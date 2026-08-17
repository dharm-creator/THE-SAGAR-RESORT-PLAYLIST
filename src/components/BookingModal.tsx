import React from 'react';
import { X, Phone, MessageCircle, MapPin, Sparkles, Utensils, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResortLogo } from './ResortLogo';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const phoneNumber = '9376032325';
  const callUrl = `tel:${phoneNumber}`;
  const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent('Hello! I would like to book a table / stay at The Sagar Resort, Bikaner.')}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass-panel-amber rounded-3xl border border-amber-500/40 p-6 sm:p-8 shadow-2xl z-10 space-y-6 text-center"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-amber-500/20 text-stone-400 hover:text-amber-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Logo */}
            <div className="flex justify-center">
              <ResortLogo size="lg" />
            </div>

            {/* Title & Description */}
            <div className="space-y-2">
              <h3 className="font-serif-marcellus text-2xl sm:text-3xl font-bold text-amber-100">
                Book Your Experience
              </h3>
              <p className="text-sm text-stone-300 max-w-sm mx-auto">
                "Enjoy delicious food, relaxing evenings and the timeless sounds of Rajasthan."
              </p>
              <div className="flex items-center justify-center gap-1.5 text-xs text-amber-300/90 pt-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Near Bypass Circle, Jaipur Ganganagar Road, Bikaner</span>
              </div>
            </div>

            {/* Services badges */}
            <div className="flex items-center justify-center gap-3 text-xs text-stone-300">
              <span className="px-3 py-1 rounded-full bg-stone-900/80 border border-amber-500/20 flex items-center gap-1">
                <Utensils className="w-3.5 h-3.5 text-amber-400" /> Restaurant
              </span>
              <span className="px-3 py-1 rounded-full bg-stone-900/80 border border-amber-500/20 flex items-center gap-1">
                <Home className="w-3.5 h-3.5 text-amber-400" /> Resort Stay
              </span>
              <span className="px-3 py-1 rounded-full bg-stone-900/80 border border-amber-500/20 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Desert Vibes
              </span>
            </div>

            {/* Direct Action Buttons */}
            <div className="space-y-3 pt-2">
              <a
                href={callUrl}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-base flex items-center justify-center gap-3 shadow-lg shadow-amber-900/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-5 h-5 fill-stone-950" />
                <span>Call: {phoneNumber}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base flex items-center justify-center gap-3 shadow-lg shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>WhatsApp: {phoneNumber}</span>
              </a>
            </div>

            <p className="text-[11px] text-stone-400 italic">
              Connect directly with our front desk for room reservations & dining tables.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
