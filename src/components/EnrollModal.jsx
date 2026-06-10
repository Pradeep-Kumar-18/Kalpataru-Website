import { useState, useEffect, useRef, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, CheckCircle, AlertCircle, Loader2, Copy, Check } from 'lucide-react';

// ─── CONFIG ──────────────────────────────────────────────────────────────────
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbyuMzR3Lo8zB0teepI5bmFOrvSIkVARvQaqNLmJN-yQiFsX08WFRkES1v1x9XwU1FCcGw/exec';

// ⚠️  Replace with your actual UPI ID
const UPI_ID   = 'kalpataruedu@okaxis';
const UPI_NAME = 'Kalpataru Edu';

// Prices
const PRICES = { '1 Month': 119, '3 Months': 219 };
// ─────────────────────────────────────────────────────────────────────────────

const backdropVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
const modalVariants = {
  hidden:  { opacity: 0, scale: 0.92, y: 40 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 28 } },
  exit:    { opacity: 0, scale: 0.92, y: 40, transition: { duration: 0.2 } },
};

// ─── FormField ────────────────────────────────────────────────────────────────
const FormField = forwardRef(({ label, name, type, placeholder, value, onChange, required }, ref) => (
  <div>
    <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>
    <input
      ref={ref} type={type} name={name} value={value} onChange={onChange}
      placeholder={placeholder} required={required}
      className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-colors"
      style={{ colorScheme: 'dark' }}
    />
  </div>
));
FormField.displayName = 'FormField';

// ─── PaymentView ─────────────────────────────────────────────────────────────
function PaymentView({ course, form, onPaid }) {
  const amount  = PRICES[form.duration] || 0;
  const upiLink = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(`${form.duration} Internship - ${course.title}`)}`;
  const qrUrl   = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(upiLink)}&size=200x200&bgcolor=1a1535&color=ffffff&margin=12`;

  const [copied,   setCopied]   = useState(false);
  const [paying,   setPaying]   = useState(false);
  const [payError, setPayError] = useState('');

  const copyUPI = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaymentConfirm = async () => {
    setPaying(true);
    setPayError('');
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action:         'payment_update',
          phone:          form.phone,
          email:          form.email,
          name:           form.name,
          internship:     course.title,
          duration:       form.duration,
          amount:         `₹${amount}`,
          payment_status: 'Paid',
          upi_id:         UPI_ID,
          paid_at:        new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        }),
      });
      onPaid();
    } catch (err) {
      console.error('Payment update failed:', err);
      setPayError('Could not update payment status. Please try again.');
      setPaying(false);
    }
  };

  const upiApps = [
    { name: 'GPay',    color: 'from-blue-500 to-blue-700',    emoji: '🟦', link: upiLink },
    { name: 'PhonePe', color: 'from-purple-500 to-purple-700', emoji: '💜', link: upiLink },
    { name: 'Paytm',   color: 'from-sky-400 to-blue-500',      emoji: '🔵', link: upiLink },
    { name: 'BHIM',    color: 'from-orange-500 to-red-500',    emoji: '🟠', link: upiLink },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-2">
      {/* Amount banner */}
      <div className={`rounded-2xl bg-gradient-to-r ${course.color} p-px mb-6`}>
        <div className="rounded-2xl bg-[#0f172a] p-5 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Amount to Pay</p>
          <p className="font-outfit text-5xl font-bold text-white">₹{amount}</p>
          <p className="text-sm text-gray-400 mt-1">{form.duration} Internship • {course.title}</p>
        </div>
      </div>

      {/* QR Code */}
      <div className="flex flex-col items-center mb-5">
        <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider">Scan with any UPI app</p>
        <div className="rounded-2xl overflow-hidden border border-white/10 p-2 bg-white/5">
          <img src={qrUrl} alt="UPI QR Code" className="w-44 h-44 rounded-xl" />
        </div>
      </div>

      {/* UPI ID copy */}
      <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-5">
        <span className="text-xs text-gray-400 mr-1">UPI ID:</span>
        <span className="text-sm text-white font-mono flex-1">{UPI_ID}</span>
        <button onClick={copyUPI} className="text-gray-400 hover:text-white transition-colors" aria-label="Copy UPI ID">
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      {/* UPI App buttons */}
      <p className="text-xs text-gray-400 text-center mb-3 uppercase tracking-wider">Or pay via app</p>
      <div className="grid grid-cols-4 gap-2 mb-6">
        {upiApps.map(({ name, color, emoji, link }) => (
          <a key={name} href={link} target="_blank" rel="noopener noreferrer"
            className={`flex flex-col items-center gap-1.5 py-3 rounded-xl bg-gradient-to-br ${color} hover:opacity-90 transition-opacity text-white`}>
            <span className="text-xl">{emoji}</span>
            <span className="text-xs font-semibold">{name}</span>
          </a>
        ))}
      </div>

      <p className="text-xs text-gray-500 text-center mb-3">
        After completing payment, click below to confirm your seat.
      </p>

      {payError && (
        <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400 mb-3">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          {payError}
        </div>
      )}

      <motion.button
        onClick={handlePaymentConfirm}
        disabled={paying}
        whileHover={{ scale: paying ? 1 : 1.02 }}
        whileTap={{ scale: paying ? 1 : 0.98 }}
        className={`w-full py-3 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 bg-gradient-to-r ${course.color} transition-opacity ${paying ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
      >
        {paying ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Confirming Payment…</>
        ) : (
          <><CheckCircle className="w-4 h-4" /> I’ve Completed Payment</>
        )}
      </motion.button>
    </motion.div>
  );
}

// ─── SuccessView ─────────────────────────────────────────────────────────────
function SuccessView({ course, form, onClose }) {
  const amount = PRICES[form.duration] || 0;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center py-6"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
        className={`w-20 h-20 rounded-full bg-gradient-to-br ${course.color} flex items-center justify-center mb-5`}
      >
        <CheckCircle className="w-10 h-10 text-white" />
      </motion.div>

      <h3 className="font-outfit text-2xl font-bold text-white mb-2">Application Submitted! 🎉</h3>
      <p className="text-gray-400 text-sm mb-1">
        Thank you, <strong className="text-white">{form.name}</strong>!
      </p>
      <p className="text-gray-400 text-sm mb-6">
        Our team will verify your payment and contact you within{' '}
        <strong className="text-white">24 hours</strong>.
      </p>

      <div className="w-full bg-white/5 rounded-xl p-4 text-left mb-6 space-y-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Summary</p>
        <div className="text-sm text-gray-300">Internship: <span className="text-white font-medium">{course.title}</span></div>
        <div className="text-sm text-gray-300">Duration: <span className="text-white font-medium">{form.duration}</span></div>
        <div className="text-sm text-gray-300">Amount Paid: <span className="text-green-400 font-bold">₹{amount}</span></div>
      </div>

      <button
        onClick={onClose}
        className={`px-8 py-3 rounded-xl font-semibold text-white text-sm bg-gradient-to-r ${course.color} hover:opacity-90 transition-opacity`}
      >
        Done
      </button>
    </motion.div>
  );
}

// ─── Main Modal ───────────────────────────────────────────────────────────────
export default function EnrollModal({ course, onClose }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', qualification: '', branch: '', duration: '', experience: '', message: '',
  });
  const [step, setStep]     = useState('form');   // form | loading | payment | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const firstInputRef = useRef(null);

  const ugBranches = [
    'Computer Science (CS)', 'Information Technology (IT)', 'Electronics & Communication (ECE)',
    'Electrical Engineering (EE)', 'Mechanical Engineering (ME)', 'Civil Engineering (CE)',
    'Artificial Intelligence & ML', 'Data Science', 'Other',
  ];
  const pgBranches = [
    'MCA', 'M.Tech (CS)', 'M.Tech (IT)', 'M.Tech (ECE)', 'M.Tech (AI/ML)',
    'M.Sc Computer Science', 'M.Sc Data Science', 'MBA (IT)', 'Other',
  ];
  const branches = form.qualification === 'UG' ? ugBranches : form.qualification === 'PG' ? pgBranches : [];

  const selectStyle = { colorScheme: 'dark', background: '#1a1535' };
  const selectClass = 'w-full border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-colors appearance-none';

  useEffect(() => {
    const t = setTimeout(() => firstInputRef.current?.focus(), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'qualification') {
      setForm({ ...form, qualification: value, branch: '' });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStep('loading');
    setErrorMsg('');

    const payload = {
      ...form,
      internship:   course.title,
      level:        course.level,
      amount:       `₹${PRICES[form.duration] || 0}`,
      payment_status: 'Pending',
      submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setStep('payment');
    } catch (err) {
      console.error('Sheet save failed:', err);
      setErrorMsg('Could not save your enrollment. Check your internet and try again.');
      setStep('error');
    }
  };

  const IconComponent = course.icon;

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label={`Apply for ${course.title} Internship`}
      >
        <motion.div
          key="modal"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top gradient bar */}
          <div className={`h-1.5 rounded-t-2xl bg-gradient-to-r ${course.color}`} />

          {/* Step indicator */}
          {(step === 'form' || step === 'loading' || step === 'error') && (
            <div className="flex items-center justify-center gap-2 pt-4 px-6">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-xs text-white font-bold">1</div>
                <span className="text-xs text-white font-medium">Details</span>
              </div>
              <div className="flex-1 h-px bg-white/20 max-w-[40px]" />
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-gray-400 font-bold">2</div>
                <span className="text-xs text-gray-400">Payment</span>
              </div>
              <div className="flex-1 h-px bg-white/20 max-w-[40px]" />
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-gray-400 font-bold">3</div>
                <span className="text-xs text-gray-400">Done</span>
              </div>
            </div>
          )}
          {step === 'payment' && (
            <div className="flex items-center justify-center gap-2 pt-4 px-6">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-xs text-white font-bold">✓</div>
                <span className="text-xs text-green-400 font-medium">Details</span>
              </div>
              <div className="flex-1 h-px bg-green-500/40 max-w-[40px]" />
              <div className="flex items-center gap-1.5">
                <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${course.color} flex items-center justify-center text-xs text-white font-bold`}>2</div>
                <span className="text-xs text-white font-medium">Payment</span>
              </div>
              <div className="flex-1 h-px bg-white/20 max-w-[40px]" />
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-gray-400 font-bold">3</div>
                <span className="text-xs text-gray-400">Done</span>
              </div>
            </div>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white transition-colors z-10"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="p-6 sm:p-8">
            {/* ── STEP: SUCCESS ── */}
            {step === 'success' && (
              <SuccessView course={course} form={form} onClose={onClose} />
            )}

            {/* ── STEP: PAYMENT ── */}
            {step === 'payment' && (
              <PaymentView
                course={course}
                form={form}
                onPaid={() => setStep('success')}
              />
            )}

            {/* ── STEP: FORM / LOADING / ERROR ── */}
            {(step === 'form' || step === 'loading' || step === 'error') && (
              <>
                {/* Header */}
                <div className="flex items-start gap-4 mt-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-outfit text-xl font-bold text-white leading-tight">
                      Apply for {course.title} Internship
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">{course.level}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {course.topics.map((t) => (
                        <span key={t} className="text-xs bg-white/10 rounded-full px-2 py-0.5 text-gray-300">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-400 mb-6 border-t border-white/10 pt-4">
                  Fill in your details — next you'll complete payment to confirm your seat.
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField ref={firstInputRef} label="Full Name *" name="name" type="text"
                      placeholder="Your full name" value={form.name} onChange={handleChange} required />
                    <FormField label="Email Address *" name="email" type="email"
                      placeholder="you@email.com" value={form.email} onChange={handleChange} required />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField label="Phone Number *" name="phone" type="tel"
                      placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} required />
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-1.5">Highest Qualification *</label>
                      <select name="qualification" value={form.qualification} onChange={handleChange}
                        required className={selectClass} style={selectStyle}>
                        <option value="" disabled style={{ background: '#1a1535' }}>Select qualification</option>
                        <option value="UG" style={{ background: '#1a1535' }}>Under Graduate (UG)</option>
                        <option value="PG" style={{ background: '#1a1535' }}>Post Graduate (PG)</option>
                      </select>
                    </div>
                  </div>

                  {branches.length > 0 && (
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-1.5">Branch / Specialization *</label>
                      <select name="branch" value={form.branch} onChange={handleChange}
                        required className={selectClass} style={selectStyle}>
                        <option value="" disabled style={{ background: '#1a1535' }}>Select your branch</option>
                        {branches.map((b) => (
                          <option key={b} value={b} style={{ background: '#1a1535' }}>{b}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Internship Duration with price */}
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-2">Internship Duration *</label>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(PRICES).map(([opt, price]) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm({ ...form, duration: opt })}
                          className={`py-3 rounded-xl text-sm font-semibold border transition-all flex flex-col items-center gap-0.5 ${
                            form.duration === opt
                              ? `bg-gradient-to-r ${course.color} border-transparent text-white shadow-lg`
                              : 'bg-white/5 border-white/15 text-gray-300 hover:border-white/30 hover:bg-white/10'
                          }`}
                        >
                          <span>{opt}</span>
                          <span className={`text-lg font-bold ${form.duration === opt ? 'text-white' : 'text-indigo-400'}`}>₹{price}</span>
                        </button>
                      ))}
                    </div>
                    <input type="text" required value={form.duration} readOnly
                      style={{ opacity: 0, height: 0, position: 'absolute' }} />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Programming Experience</label>
                    <select name="experience" value={form.experience} onChange={handleChange}
                      className={selectClass} style={selectStyle}>
                      <option value="" style={{ background: '#1a1535' }}>Select experience level</option>
                      <option value="No experience" style={{ background: '#1a1535' }}>No Experience (Fresher)</option>
                      <option value="0-1 year" style={{ background: '#1a1535' }}>0 – 1 Year</option>
                      <option value="1-3 years" style={{ background: '#1a1535' }}>1 – 3 Years</option>
                      <option value="3+ years" style={{ background: '#1a1535' }}>3+ Years</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Message (Optional)</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={3}
                      placeholder="Any questions or specific goals..."
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-colors resize-none"
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>

                  {step === 'error' && (
                    <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-sm text-red-400">
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={step === 'loading'}
                    whileHover={{ scale: step === 'loading' ? 1 : 1.02 }}
                    whileTap={{ scale: step === 'loading' ? 1 : 0.98 }}
                    className={`w-full py-3 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-opacity bg-gradient-to-r ${course.color} ${step === 'loading' ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`}
                  >
                    {step === 'loading' ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</>
                    ) : (
                      <>Proceed to Payment <ChevronRight className="w-4 h-4" /></>
                    )}
                  </motion.button>

                  <p className="text-center text-xs text-gray-500">
                    By submitting, you agree to be contacted by Kalpataru Edu regarding this internship.
                  </p>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
