import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, Calendar, CheckCircle2, Search, Users } from 'lucide-react';
import { APARTMENTS, formatNaira } from '../data/havenData';

export interface SearchSelection {
  checkIn: string;
  checkOut: string;
  guests: number;
  category: string;
}

interface BookingSearchProps {
  onProceedToEnquiry: (selection: SearchSelection) => void;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getOffsetIso(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function countNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = end.getTime() - start.getTime();
  return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
}

export function BookingSearch({ onProceedToEnquiry }: BookingSearchProps) {
  const today = useMemo(() => getTodayIso(), []);
  const [checkIn, setCheckIn] = useState(() => getOffsetIso(2));
  const [checkOut, setCheckOut] = useState(() => getOffsetIso(5));
  const [guests, setGuests] = useState<number>(2);
  const [category, setCategory] = useState<string>('All Categories');
  const [error, setError] = useState<string>('');
  const [submittedQuery, setSubmittedQuery] = useState<SearchSelection | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      setSubmittedQuery(null);
      return;
    }

    if (checkIn < today) {
      setError('Check-in date cannot be in the past.');
      setSubmittedQuery(null);
      return;
    }

    if (checkOut <= checkIn) {
      setError('Check-out date must be after the check-in date.');
      setSubmittedQuery(null);
      return;
    }

    setSubmittedQuery({ checkIn, checkOut, guests, category });
  };

  const matchingApartments = useMemo(() => {
    if (!submittedQuery) return [];
    return APARTMENTS.filter((apt) => {
      const fitsGuests = apt.maxGuests >= submittedQuery.guests;
      const matchesCat =
        submittedQuery.category === 'All Categories' ||
        apt.categoryValue === submittedQuery.category;
      return fitsGuests && matchesCat;
    });
  }, [submittedQuery]);

  const nights = submittedQuery ? countNights(submittedQuery.checkIn, submittedQuery.checkOut) : 0;

  return (
    <div className="w-full bg-[#F7F3ED] text-[#292724] shadow-[0_24px_60px_-15px_rgba(41,39,36,0.28)]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 divide-y divide-[#E8DCCB] md:grid-cols-2 md:divide-y-0 lg:grid-cols-[1fr_1fr_0.8fr_1.15fr_auto]"
      >
        {/* Check-in */}
        <div className="flex flex-col justify-center px-5 py-4 md:border-r md:border-b md:border-[#E8DCCB] lg:border-b-0">
          <label
            htmlFor="hero-checkin"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#806B56]"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Check-in Date</span>
          </label>
          <input
            id="hero-checkin"
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => {
              const nextCheckIn = e.target.value;
              setCheckIn(nextCheckIn);
              setError('');
              if (checkOut && nextCheckIn >= checkOut) {
                const d = new Date(`${nextCheckIn}T00:00:00`);
                d.setDate(d.getDate() + 1);
                setCheckOut(d.toISOString().split('T')[0]);
              }
            }}
            className="tabular-nums min-h-[38px] w-full bg-transparent text-sm font-medium text-[#292724] focus:outline-none"
          />
        </div>

        {/* Check-out */}
        <div className="flex flex-col justify-center px-5 py-4 md:border-b md:border-[#E8DCCB] lg:border-r lg:border-b-0">
          <label
            htmlFor="hero-checkout"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#806B56]"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Check-out Date</span>
          </label>
          <input
            id="hero-checkout"
            type="date"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setError('');
            }}
            className="tabular-nums min-h-[38px] w-full bg-transparent text-sm font-medium text-[#292724] focus:outline-none"
          />
        </div>

        {/* Guests */}
        <div className="flex flex-col justify-center px-5 py-4 md:border-r md:border-[#E8DCCB]">
          <label
            htmlFor="hero-guests"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#806B56]"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Guests</span>
          </label>
          <select
            id="hero-guests"
            value={guests}
            onChange={(e) => {
              setGuests(Number(e.target.value));
              setError('');
            }}
            className="tabular-nums min-h-[38px] w-full bg-transparent text-sm font-medium text-[#292724] focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div className="flex flex-col justify-center px-5 py-4 lg:border-r lg:border-[#E8DCCB]">
          <label
            htmlFor="hero-category"
            className="mb-1.5 text-xs font-medium text-[#806B56]"
          >
            Apartment Category
          </label>
          <select
            id="hero-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setError('');
            }}
            className="min-h-[38px] w-full bg-transparent text-sm font-medium text-[#292724] focus:outline-none"
          >
            <option value="All Categories">All Apartment Categories</option>
            {APARTMENTS.map((apt) => (
              <option key={apt.id} value={apt.categoryValue}>
                {apt.name}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <div className="flex items-stretch p-3 md:col-span-2 lg:col-span-1 lg:p-3">
          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#34483B] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#29392F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B] lg:w-auto"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Search Availability</span>
          </button>
        </div>
      </form>

      {/* Validation error message */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 border-t border-[#E8DCCB] bg-[#FBF4F2] px-5 py-3 text-sm text-[#8F3524]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Sample Availability Result Preview */}
      {submittedQuery && !error && (
        <div
          aria-live="polite"
          className="border-t border-[#E8DCCB] bg-[#FFFFFF] px-5 py-4 sm:px-6"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-[#E8DCCB]/80 pb-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-medium text-[#34483B]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Sample availability preview for{' '}
                <span className="tabular-nums font-semibold text-[#292724]">
                  {nights} {nights === 1 ? 'night' : 'nights'}
                </span>{' '}
                ({submittedQuery.checkIn} to {submittedQuery.checkOut}) · {submittedQuery.guests}{' '}
                {submittedQuery.guests === 1 ? 'guest' : 'guests'}
              </span>
            </div>
            <p className="text-xs text-[#8C8983]">
              Illustrative preview only — real-time availability is confirmed by management upon enquiry.
            </p>
          </div>

          {matchingApartments.length > 0 ? (
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {matchingApartments.map((apt) => (
                <div
                  key={apt.id}
                  className="flex flex-col justify-between border border-[#E8DCCB] bg-[#F7F3ED]/60 p-3.5"
                >
                  <div>
                    <p className="font-serif text-base font-medium text-[#292724]">{apt.name}</p>
                    <p className="mt-0.5 text-xs text-[#806B56]">
                      {apt.bedroomsLabel} · Up to {apt.maxGuests} guests
                    </p>
                    <p className="tabular-nums mt-2 text-sm font-medium text-[#292724]">
                      {formatNaira(apt.sampleNightlyPriceNaira)}{' '}
                      <span className="text-xs font-normal text-[#8C8983]">/ night (sample)</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onProceedToEnquiry({
                        checkIn: submittedQuery.checkIn,
                        checkOut: submittedQuery.checkOut,
                        guests: submittedQuery.guests,
                        category: apt.categoryValue,
                      })
                    }
                    className="mt-3 inline-flex min-h-[38px] items-center justify-between border border-[#34483B]/25 bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#34483B] transition-colors hover:bg-[#34483B] hover:text-[#FFFFFF]"
                  >
                    <span>Enquire for Dates</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 flex flex-col justify-between gap-3 border border-[#E8DCCB] bg-[#F7F3ED]/70 p-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#292724]">
                No single unit in the selected category accommodates {submittedQuery.guests} guests. Try
                selecting the Two-Bedroom Apartment, Premium Residence, or contact us for multi-suite
                arrangements.
              </p>
              <button
                type="button"
                onClick={() =>
                  onProceedToEnquiry({
                    checkIn: submittedQuery.checkIn,
                    checkOut: submittedQuery.checkOut,
                    guests: submittedQuery.guests,
                    category: 'Premium Residence',
                  })
                }
                className="shrink-0 whitespace-nowrap bg-[#34483B] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#29392F]"
              >
                Send Custom Enquiry
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
