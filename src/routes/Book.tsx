import React, { useState, useEffect } from 'react';
import { useSearch, useRouter } from '@tanstack/react-router';
import { services } from '../mockData';
import type { Service, Booking } from '../types';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, ArrowLeft } from 'lucide-react';

export const Book: React.FC = () => {
  const search = useSearch({ from: '/book' }) as { service?: string };
  const router = useRouter();

  // Booking Form State
  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [bookingSummary, setBookingSummary] = useState<Booking | null>(null);

  // Auto-select service if passed in search query
  useEffect(() => {
    if (search.service) {
      const service = services.find((s) => s.id === search.service);
      if (service) {
        setSelectedService(service);
        setStep(2); // Jump to step 2 directly
      }
    }
  }, [search.service]);

  // Available Time Slots
  const timeSlots = [
    '09:00 AM',
    '10:30 AM',
    '11:45 AM',
    '01:15 PM',
    '02:30 PM',
    '03:45 PM',
    '05:00 PM',
  ];

  // Helper to generate next 7 days for booking date selection
  const getNextSevenDays = () => {
    const dates = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 1; i <= 8; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      // Skip Sundays
      if (date.getDay() !== 0) {
        dates.push({
          fullDateString: date.toISOString().split('T')[0],
          dayName: days[date.getDay()],
          dayNum: date.getDate(),
          monthName: months[date.getMonth()],
        });
      }
    }
    return dates;
  };

  const datesList = getNextSevenDays();

  // Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedDate || !selectedTime) return;

    const mockBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      serviceId: selectedService.id,
      date: selectedDate,
      time: selectedTime,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      notes: formData.notes,
    };

    // Save mock booking to localStorage
    const existingBookings = JSON.parse(localStorage.getItem('lumina_bookings') || '[]');
    localStorage.setItem('lumina_bookings', JSON.stringify([...existingBookings, mockBooking]));

    setBookingSummary(mockBooking);
    setStep(4);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
    setFormData({ name: '', email: '', phone: '', notes: '' });
    setBookingSummary(null);
    router.navigate({ to: '/book', search: { service: undefined } });
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen relative font-sans">
      {/* Background blobs */}
      <div className="organic-blob bg-[#E5D3D3] w-[500px] h-[500px] top-[-100px] left-[-150px]" />
      <div className="organic-blob bg-[#D4E2C5] w-[450px] h-[450px] bottom-[10%] right-[-150px] [animation-delay:4s]" />

      <div className="max-w-4xl mx-auto">
        
        {/* Progress Tracker (Steps 1-3) */}
        {step < 4 && (
          <div className="mb-12 flex justify-between items-center max-w-lg mx-auto">
            <div className="flex flex-col items-center">
              <button 
                onClick={() => step > 1 && setStep(1)}
                disabled={step === 1}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-serif transition-colors ${
                  step >= 1 ? 'bg-[#344E41] text-[#F9F7F2]' : 'bg-[#588157]/20 text-[#344E41]/50'
                }`}
              >
                1
              </button>
              <span className="text-[10px] uppercase tracking-wider mt-2 font-semibold text-[#344E41]">Service</span>
            </div>
            <div className={`flex-1 h-[1px] mx-4 transition-colors ${step >= 2 ? 'bg-[#344E41]' : 'bg-[#588157]/25'}`} />
            <div className="flex flex-col items-center">
              <button 
                onClick={() => step > 2 && setStep(2)}
                disabled={step <= 2}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-serif transition-colors ${
                  step >= 2 ? 'bg-[#344E41] text-[#F9F7F2]' : 'bg-[#588157]/20 text-[#344E41]/50'
                }`}
              >
                2
              </button>
              <span className="text-[10px] uppercase tracking-wider mt-2 font-semibold text-[#344E41]">Schedule</span>
            </div>
            <div className={`flex-1 h-[1px] mx-4 transition-colors ${step >= 3 ? 'bg-[#344E41]' : 'bg-[#588157]/25'}`} />
            <div className="flex flex-col items-center">
              <span className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-serif transition-colors ${
                step >= 3 ? 'bg-[#344E41] text-[#F9F7F2]' : 'bg-[#588157]/20 text-[#344E41]/50'
              }`}>
                3
              </span>
              <span className="text-[10px] uppercase tracking-wider mt-2 font-semibold text-[#344E41]">Details</span>
            </div>
          </div>
        )}

        {/* Wizard Cards */}
        <div className="glass rounded-[3rem] p-8 md:p-12 border border-[#588157]/25 shadow-xl relative overflow-hidden bg-white/75">
          
          {/* STEP 1: SELECT SERVICE */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-4xl font-serif text-[#344E41] mb-2 font-medium text-center">Select Treatment</h2>
              <p className="text-sm text-[#344E41]/70 text-center mb-10 max-w-md mx-auto">
                Select from our medical-grade aesthetic procedures and wellness therapies.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => {
                      setSelectedService(service);
                      setStep(2);
                    }}
                    className={`p-6 rounded-[2rem] border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      selectedService?.id === service.id
                        ? 'border-[#344E41] bg-[#344E41]/5 shadow-md'
                        : 'border-[#588157]/15 hover:border-[#588157] bg-white/40 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <span className="bg-[#A3B18A]/20 text-[#344E41] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3.5 inline-block">
                        {service.category}
                      </span>
                      <h3 className="text-2xl font-serif font-medium text-[#344E41] mb-2">{service.name}</h3>
                      <p className="text-xs text-[#344E41]/70 leading-relaxed mb-4">{service.description}</p>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-[#588157]/10 text-xs font-semibold uppercase tracking-wider text-[#588157]">
                      <span>{service.duration}</span>
                      <span>R{service.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT DATE & TIME */}
          {step === 2 && selectedService && (
            <div className="animate-fade-in">
              <button 
                onClick={() => setStep(1)} 
                className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#588157] font-bold hover:text-[#344E41] mb-6"
              >
                <ArrowLeft size={14} />
                <span>Back</span>
              </button>

              <h2 className="text-4xl font-serif text-[#344E41] mb-2 font-medium text-center">Schedule Session</h2>
              <p className="text-sm text-[#344E41]/70 text-center mb-10">
                Booking: <span className="font-serif italic font-medium">{selectedService.name}</span>
              </p>

              {/* Date selection carousel */}
              <div className="mb-10">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#344E41] mb-4 flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>1. Choose Date</span>
                </h4>
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
                  {datesList.map((d) => (
                    <button
                      key={d.fullDateString}
                      onClick={() => setSelectedDate(d.fullDateString)}
                      className={`flex flex-col items-center justify-center min-w-[76px] py-4 rounded-2xl border transition-all ${
                        selectedDate === d.fullDateString
                          ? 'bg-[#344E41] text-[#F9F7F2] border-[#344E41] shadow-md'
                          : 'bg-white/50 border-[#588157]/15 hover:border-[#344E41] text-[#344E41]'
                      }`}
                    >
                      <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">{d.dayName}</span>
                      <span className="text-2xl font-serif font-bold my-1">{d.dayNum}</span>
                      <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">{d.monthName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time selection slots */}
              {selectedDate && (
                <div className="mb-10 animate-fade-in">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#344E41] mb-4 flex items-center gap-1.5">
                    <Clock size={14} />
                    <span>2. Choose Time Slot</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3.5 rounded-xl border text-sm font-semibold transition-all ${
                          selectedTime === time
                            ? 'bg-[#344E41] text-[#F9F7F2] border-[#344E41] shadow'
                            : 'bg-white/50 border-[#588157]/15 hover:border-[#344E41] text-[#344E41]'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Continue button */}
              <div className="flex justify-end pt-4 border-t border-[#588157]/10">
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep(3)}
                  className="btn-primary px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest disabled:opacity-40 disabled:pointer-events-none"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CONTACT DETAILS */}
          {step === 3 && selectedService && selectedDate && selectedTime && (
            <div className="animate-fade-in">
              <button 
                onClick={() => setStep(2)} 
                className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#588157] font-bold hover:text-[#344E41] mb-6"
              >
                <ArrowLeft size={14} />
                <span>Back</span>
              </button>

              <h2 className="text-4xl font-serif text-[#344E41] mb-2 font-medium text-center">Your Details</h2>
              <p className="text-sm text-[#344E41]/70 text-center mb-10">
                Appointment: <span className="font-serif italic font-medium">{selectedService.name}</span> on <span className="font-semibold">{selectedDate}</span> at <span className="font-semibold">{selectedTime}</span>
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#344E41]/40" size={16} />
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white/70 border border-[#588157]/20 focus:outline-none focus:border-[#344E41] focus:ring-1 focus:ring-[#344E41] text-sm text-[#344E41] transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#344E41]/40" size={16} />
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white/70 border border-[#588157]/20 focus:outline-none focus:border-[#344E41] focus:ring-1 focus:ring-[#344E41] text-sm text-[#344E41] transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#344E41]/40" size={16} />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white/70 border border-[#588157]/20 focus:outline-none focus:border-[#344E41] focus:ring-1 focus:ring-[#344E41] text-sm text-[#344E41] transition-all"
                    />
                  </div>

                  {/* Service Details Static */}
                  <div className="flex items-center bg-[#A3B18A]/10 border border-[#A3B18A]/20 rounded-2xl px-5 py-3 text-xs text-[#344E41]">
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#588157] mb-0.5">Est. Treatment Cost</p>
                      <p className="text-sm font-semibold">R{selectedService.price} (payable post-session)</p>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="relative">
                  <FileText className="absolute left-4 top-4 text-[#344E41]/40" size={16} />
                  <textarea
                    placeholder="Special requests or medical notes (optional)..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                    className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white/70 border border-[#588157]/20 focus:outline-none focus:border-[#344E41] focus:ring-1 focus:ring-[#344E41] text-sm text-[#344E41] transition-all"
                  />
                </div>

                {/* Submit button */}
                <div className="flex justify-end pt-4 border-t border-[#588157]/10">
                  <button
                    type="submit"
                    className="btn-primary px-10 py-4 rounded-full text-xs font-bold uppercase tracking-[0.15em]"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 4: SUCCESS CONFIRMATION */}
          {step === 4 && bookingSummary && selectedService && (
            <div className="text-center py-6 animate-fade-in">
              <div className="w-20 h-20 bg-[#588157]/10 text-[#588157] rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-[#588157]/10">
                <CheckCircle size={40} />
              </div>
              
              <h2 className="text-4xl font-serif text-[#344E41] mb-3 font-medium">Appointment Confirmed!</h2>
              <p className="text-sm text-[#344E41]/70 max-w-md mx-auto mb-10">
                Thank you, <span className="font-semibold">{formData.name}</span>. Your reservation is set. A confirmation email and text reminder has been sent to you.
              </p>

              <div className="max-w-md mx-auto bg-white/50 border border-[#588157]/15 rounded-2xl p-6 text-left mb-10 text-sm space-y-4 shadow-sm">
                <div className="flex justify-between items-center pb-3 border-b border-[#588157]/10">
                  <span className="text-[#344E41]/60 font-semibold uppercase tracking-wider text-[10px]">Booking Reference</span>
                  <span className="font-mono font-semibold text-[#344E41]">{bookingSummary.id}</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <span className="text-[#344E41]/60 font-semibold uppercase tracking-wider text-[10px] mt-0.5">Treatment</span>
                  <span className="font-serif font-medium text-base text-[#344E41] text-right">{selectedService.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#344E41]/60 font-semibold uppercase tracking-wider text-[10px]">Schedule</span>
                  <span className="font-semibold text-[#344E41]">{bookingSummary.date} at {bookingSummary.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#344E41]/60 font-semibold uppercase tracking-wider text-[10px]">Estimated Price</span>
                  <span className="font-semibold text-[#344E41]">R{selectedService.price}</span>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={resetForm}
                  className="btn-outline px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest"
                >
                  Book Another Session
                </button>
                <button
                  onClick={() => router.navigate({ to: '/' })}
                  className="btn-primary px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest"
                >
                  Return Home
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
