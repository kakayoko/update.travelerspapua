import { useEffect } from 'react';
import { ArrowRight, LogIn, ShieldCheck, UserPlus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BookingModal() {
  const {
    authUser,
    bookingModalOpen,
    bookingInitialServiceId,
    closeBookingModal,
    navigate,
    t,
  } = useApp();

  useEffect(() => {
    if (!bookingModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookingModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bookingModalOpen, closeBookingModal]);

  if (!bookingModalOpen) return null;

  const handleGoToPortal = (mode: 'register' | 'login' | 'new_booking') => {
    const params = new URLSearchParams(
      mode === 'new_booking' ? { tab: 'new_booking' } : { mode, tab: 'new_booking' }
    );
    if (bookingInitialServiceId !== null) {
      params.set('service_id', String(bookingInitialServiceId));
    }
    closeBookingModal();
    navigate(`/portal?${params.toString()}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={closeBookingModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B67]/55 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto animate-tp-scale-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-4 sm:px-5 py-4 border-b border-slate-200 bg-[#F8FAFC]">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#1687C9]/10 text-[#1687C9] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="booking-modal-title" className="text-sm sm:text-base font-bold text-[#123B67] leading-snug">
                {t('booking_gate.title')}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label={t('booking.close')}
            className="p-1.5 text-slate-500 hover:text-[#123B67] rounded-lg hover:bg-slate-200/60 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Body — Account Notice & Action Only */}
        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {t('booking_gate.intro')}
          </p>

          {authUser?.role_slug === 'guest' ? (
            <button
              type="button"
              onClick={() => handleGoToPortal('new_booking')}
              data-testid="booking-gate-continue-portal-btn"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>{t('booking_gate.continue_portal_btn')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleGoToPortal('register')}
                data-testid="booking-gate-register-btn"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1687C9] hover:bg-[#123B67] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>{t('booking_gate.register_btn')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleGoToPortal('login')}
                data-testid="booking-gate-login-btn"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#123B67] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>{t('booking_gate.login_btn')}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
