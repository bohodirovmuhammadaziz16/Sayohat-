import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Download,
  Plane,
  Printer,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { CabinClass, CurrencyCode, DemoBookingRecord, Flight, TripType } from '../types/travel';
import { formatCurrency } from '../services/apiArchitecture';

interface FlightReservationModalProps {
  flight: Flight;
  cabin: CabinClass;
  passengers: { adults: number; children: number };
  tripType: TripType;
  departDate: string;
  returnDate: string;
  currency: CurrencyCode;
  onClose: () => void;
  onConfirmBooking: (record: DemoBookingRecord) => void;
}

const STEPS = [
  '1. Parvozni tanlash',
  '2. Yo‘lovchi ma’lumotlari',
  '3. Bron xulosasi',
  '4. To‘lov interfeysi',
  '5. Tasdiqlash',
];

export const FlightReservationModal: React.FC<FlightReservationModalProps> = ({
  flight,
  cabin,
  passengers,
  tripType,
  departDate,
  returnDate,
  currency,
  onClose,
  onConfirmBooking,
}) => {
  const [step, setStep] = useState(1);

  // Passenger form (sensitive passport/payment values are kept strictly in React state & NEVER stored in localStorage)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('1994-05-12');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+998 90 ');
  const [passportNo, setPassportNo] = useState('');
  const [formError, setFormError] = useState('');

  // Demo payment fields
  const [paymentMethod, setPaymentMethod] = useState<'uzcard' | 'humo' | 'visa'>('visa');
  const [cardLastFour, setCardLastFour] = useState('4242');
  const [bookingRef, setBookingRef] = useState('');

  const totalUsd = flight.priceUsd;

  const validatePassenger = () => {
    if (!firstName.trim() || !lastName.trim()) {
      setFormError('Iltimos, yo‘lovchining ismi va familiyasini kiriting.');
      return false;
    }
    if (!email.includes('@')) {
      setFormError('To‘g‘ri elektron pochta manzilini kiriting.');
      return false;
    }
    if (phone.trim().length < 9) {
      setFormError('Telefon raqamingizni to‘liq kiriting.');
      return false;
    }
    if (passportNo.trim().length < 6) {
      setFormError('Pasport seriyasi va raqamini kiriting.');
      return false;
    }
    setFormError('');
    return true;
  };

  const handleCompleteDemoBooking = () => {
    const ref = `TRX-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
    const record: DemoBookingRecord = {
      reference: ref,
      type: 'flight',
      title: `${flight.originCity} (${flight.originCode}) → ${flight.destinationCity} (${flight.destinationCode})`,
      subtitle: `${flight.airline.name} · ${flight.flightNumber} · ${cabin}`,
      dateLabel: tripType === 'round-trip' ? `${departDate} — ${returnDate}` : departDate,
      travelersLabel: `${passengers.adults} katta${
        passengers.children > 0 ? `, ${passengers.children} bola` : ''
      }`,
      totalUsd,
      currencyAtBooking: currency,
      statusUz: 'Namoyish broni tasdiqlandi',
      createdAt: new Date().toLocaleDateString('uz-UZ'),
      passengerSummary: `${firstName.trim()} ${lastName.trim()}`,
      isDemo: true,
    };
    onConfirmBooking(record);
    setStep(5);
  };

  const handleDownloadSummary = () => {
    const content = [
      'TRAVELEX — NAMOYISH AVIABILET BRON XULOSASI',
      '===========================================',
      `Bron kodi: ${bookingRef}`,
      `Holati: Namoyish broni (haqiqiy aviakompaniya chiptasi emas)`,
      `Yo‘lovchi: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Telefon: ${phone}`,
      `Yo‘nalish: ${flight.originCity} (${flight.originCode}) -> ${flight.destinationCity} (${flight.destinationCode})`,
      `Aviakompaniya: ${flight.airline.name} (${flight.flightNumber})`,
      `Vaqt: ${flight.departureTime} — ${flight.arrivalTime} (${flight.durationLabel})`,
      `Sana: ${departDate}${tripType === 'round-trip' ? ` / Qaytish: ${returnDate}` : ''}`,
      `Klass: ${cabin}`,
      `Jami namoyish narxi: ${formatCurrency(totalUsd, currency)}`,
      '',
      'Eslatma: Haqiqiy chipta chiqarish uchun vakolatli to‘lov va avia provayder ulanishi talab etiladi.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${bookingRef}-itinerary.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101C2C]/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Aviabilet bron qilish"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E8EDF2]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#101C2C] text-white flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold">Aviabilet bron qilish</h3>
            <p className="text-xs text-[#E8EDF2]/75">
              {flight.originCity} ({flight.originCode}) → {flight.destinationCity} (
              {flight.destinationCode})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stepper */}
        <div className="px-6 py-3 bg-[#F8F9FA] border-b border-[#E8EDF2] flex items-center gap-2 overflow-x-auto no-scrollbar">
          {STEPS.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <div
                key={label}
                className={`text-xs font-semibold whitespace-nowrap px-3 py-1.5 rounded-lg ${
                  active
                    ? 'bg-[#3286C8] text-white'
                    : done
                    ? 'bg-[#101C2C]/10 text-[#101C2C]'
                    : 'text-[#172A40]/50'
                }`}
              >
                {label}
              </div>
            );
          })}
        </div>

        <div className="p-6 space-y-6">
          {/* Demo notice */}
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E8EDF2] text-xs text-[#172A40]/80">
            <AlertCircle className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
            <span>
              <strong>Namoyish broni:</strong> Ushbu jarayon real to‘lov yechmaydi va haqiqiy
              aviachipta rasmiylashtirmaydi. Pasport hamda karta ma’lumotlari brauzer xotirasida
              saqlanmaydi.
            </span>
          </div>

          {/* Step 1: Select Flight */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-[#E8EDF2] bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center"
                      style={{ backgroundColor: flight.airline.color }}
                    >
                      {flight.airline.code}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#101C2C]">{flight.airline.name}</p>
                      <p className="text-xs text-[#172A40]/65">
                        {flight.flightNumber} · {flight.aircraft}
                      </p>
                    </div>
                  </div>
                  <span className="text-lg font-extrabold text-[#101C2C] tabular-nums">
                    {formatCurrency(totalUsd, currency)}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[#E8EDF2] text-xs">
                  <div>
                    <span className="text-[#172A40]/60 block">Jo‘nash</span>
                    <span className="font-bold text-[#101C2C] tabular-nums">
                      {flight.departureTime} · {flight.originCode}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#172A40]/60 block">Davomiyligi</span>
                    <span className="font-bold text-[#101C2C]">{flight.durationLabel}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#172A40]/60 block">Yetib kelish</span>
                    <span className="font-bold text-[#101C2C] tabular-nums">
                      {flight.arrivalTime} · {flight.destinationCode}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-sm font-semibold cursor-pointer"
                >
                  Davom etish
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Passenger Information */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#101C2C] mb-1">Ism</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Azizbek"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Familiya
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Karimov"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Tug‘ilgan sana
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Elektron pochta
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="azizbek@example.uz"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Telefon raqami
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm focus:outline-none focus:border-[#3286C8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Pasport seriyasi va raqami (saqlanmaydi)
                  </label>
                  <input
                    type="text"
                    value={passportNo}
                    onChange={(e) => setPassportNo(e.target.value.toUpperCase())}
                    placeholder="FA1234567"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8EDF2] text-sm font-mono focus:outline-none focus:border-[#3286C8]"
                  />
                </div>
              </div>

              {formError && <p className="text-xs font-semibold text-red-600">{formError}</p>}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-xl border border-[#E8EDF2] text-xs font-semibold text-[#101C2C] cursor-pointer"
                >
                  Orqaga
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (validatePassenger()) setStep(3);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-sm font-semibold cursor-pointer"
                >
                  Xulosaga o‘tish
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Summary */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#172A40]/70">Yo‘lovchi:</span>
                  <span className="font-bold text-[#101C2C]">
                    {firstName} {lastName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#172A40]/70">Yo‘nalish:</span>
                  <span className="font-bold text-[#101C2C]">
                    {flight.originCity} ({flight.originCode}) → {flight.destinationCity} (
                    {flight.destinationCode})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#172A40]/70">Sana:</span>
                  <span className="font-semibold text-[#101C2C] tabular-nums">
                    {departDate} {tripType === 'round-trip' ? `— ${returnDate}` : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#172A40]/70">Klass va bagaj:</span>
                  <span className="font-semibold text-[#101C2C]">
                    {cabin} · {flight.baggageKg} kg
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#E8EDF2] text-base">
                  <span className="font-bold text-[#101C2C]">Jami namoyish qiymati:</span>
                  <span className="font-extrabold text-[#3286C8] tabular-nums">
                    {formatCurrency(totalUsd, currency)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 rounded-xl border border-[#E8EDF2] text-xs font-semibold text-[#101C2C] cursor-pointer"
                >
                  Orqaga
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-2.5 rounded-xl bg-[#3286C8] hover:bg-[#2770aa] text-white text-sm font-semibold cursor-pointer"
                >
                  To‘lov sahifasiga o‘tish
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Demo Payment */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'visa', label: 'Visa / Mastercard' },
                  { id: 'uzcard', label: 'Uzcard (Demo)' },
                  { id: 'humo', label: 'Humo (Demo)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as 'uzcard' | 'humo' | 'visa')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                      paymentMethod === m.id
                        ? 'border-[#3286C8] bg-[#3286C8]/10 text-[#101C2C]'
                        : 'border-[#E8EDF2] text-[#172A40]/70'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-[#E8EDF2] bg-[#F8F9FA] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#101C2C]">
                  <CreditCard className="w-4 h-4 text-[#3286C8]" />
                  <span>Namoyish to‘lov kartasi (Haqiqiy yechim amalga oshirilmaydi)</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    readOnly
                    value={`•••• •••• •••• ${cardLastFour}`}
                    className="px-3 py-2 rounded-lg border border-[#E8EDF2] bg-white text-sm font-mono"
                  />
                  <input
                    type="text"
                    value={cardLastFour}
                    maxLength={4}
                    onChange={(e) => setCardLastFour(e.target.value.replace(/\D/g, ''))}
                    placeholder="Oxirgi 4 raqam"
                    className="px-3 py-2 rounded-lg border border-[#E8EDF2] bg-white text-sm font-mono"
                  />
                </div>
                <p className="text-[11px] text-[#172A40]/65 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3286C8]" />
                  <span>
                    Real to‘lovlar vakolatli to‘lov shlyuzi ulanganidan so‘ng faollashadi.
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2.5 rounded-xl border border-[#E8EDF2] text-xs font-semibold text-[#101C2C] cursor-pointer"
                >
                  Orqaga
                </button>
                <button
                  type="button"
                  onClick={handleCompleteDemoBooking}
                  className="px-6 py-2.5 rounded-xl bg-[#101C2C] hover:bg-[#172A40] text-white text-sm font-semibold cursor-pointer"
                >
                  Namoyish bronini tasdiqlash ({formatCurrency(totalUsd, currency)})
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Confirmation + Printable Ticket-Style Itinerary */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#3286C8]/10 border border-[#3286C8]/30">
                <CheckCircle2 className="w-6 h-6 text-[#3286C8] shrink-0" />
                <div>
                  <p className="text-sm font-bold text-[#101C2C]">
                    Namoyish broni muvaffaqiyatli yaratildi!
                  </p>
                  <p className="text-xs text-[#172A40]/75">
                    Bron raqami: <strong className="font-mono">{bookingRef}</strong> · Bu namunaviy
                    marshrut varaqasidir (real aviakompaniya chiptasi emas).
                  </p>
                </div>
              </div>

              {/* Printable Ticket-Style Itinerary */}
              <div
                id="printable-itinerary"
                className="rounded-2xl border border-[#E8EDF2] overflow-hidden bg-white"
              >
                <div className="px-5 py-3 bg-[#101C2C] text-white flex items-center justify-between">
                  <span className="font-extrabold tracking-tight">TRAVELEX · MARSHRUT VARAQASI</span>
                  <span className="font-mono text-xs text-[#C6A66B]">
                    NAMOYISH BRON: {bookingRef}
                  </span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] text-[#172A40]/60 block">Yo‘lovchi</span>
                      <span className="text-sm font-bold text-[#101C2C] inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#3286C8]" />
                        {firstName} {lastName}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#172A40]/60 block">Aviakompaniya</span>
                      <span className="text-sm font-bold text-[#101C2C]">
                        {flight.airline.name} ({flight.flightNumber})
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#172A40]/60 block">Sayohat klassi</span>
                      <span className="text-sm font-bold text-[#101C2C]">{cabin}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 items-center py-4 border-y border-dashed border-[#E8EDF2]">
                    <div>
                      <p className="text-2xl font-extrabold text-[#101C2C]">{flight.originCode}</p>
                      <p className="text-xs text-[#172A40]/75">{flight.originCity}</p>
                      <p className="text-xs font-mono text-[#3286C8] mt-1">
                        {departDate} · {flight.departureTime}
                      </p>
                    </div>
                    <div className="text-center">
                      <Plane className="w-5 h-5 text-[#3286C8] mx-auto mb-1" />
                      <p className="text-xs font-semibold text-[#172A40]/70">
                        {flight.durationLabel}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-extrabold text-[#101C2C]">
                        {flight.destinationCode}
                      </p>
                      <p className="text-xs text-[#172A40]/75">{flight.destinationCity}</p>
                      <p className="text-xs font-mono text-[#3286C8] mt-1">{flight.arrivalTime}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#172A40]/75">
                    <span>Bagaj: {flight.baggageKg} kg</span>
                    <span className="font-bold text-[#101C2C] tabular-nums">
                      Namoyish qiymati: {formatCurrency(totalUsd, currency)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EDF2] hover:bg-[#F8F9FA] text-xs font-semibold text-[#101C2C] cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#3286C8]" />
                    <span>Xulosani yuklab olish</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EDF2] hover:bg-[#F8F9FA] text-xs font-semibold text-[#101C2C] cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#172A40]" />
                    <span>Chop etish</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-[#101C2C] text-white text-sm font-semibold cursor-pointer"
                >
                  Tayyor
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
