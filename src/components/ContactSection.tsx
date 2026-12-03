import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Send,
  RotateCcw,
  Navigation,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { AGENCY_INFO, EXPERIENCES } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

interface ContactSectionProps {
  inquiryPackageId: string;
  onClearInquiryPackage: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  inquiryPackageId,
  onClearInquiryPackage,
}) => {
  const { lang, isRtl } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    partyType: 'umrah',
    selectedPackageId: inquiryPackageId || '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (inquiryPackageId) {
      const matchedExp = EXPERIENCES.find((e) => e.id === inquiryPackageId);
      const expTitle = matchedExp ? matchedExp.title[lang] : '';
      setFormData((prev) => ({
        ...prev,
        selectedPackageId: inquiryPackageId,
        message:
          prev.message ||
          (isRtl
            ? `مرحباً فريق وايت بالاس، أرغب في الاستفسار عن برنامج "${expTitle}". يرجى مشاركة التوافر وتفاصيل التخصيص.`
            : `Hello White Palace team, I am interested in planning the "${expTitle}" experience. Please share availability and customization details.`),
      }));
    }
  }, [inquiryPackageId, lang, isRtl]);

  const isOfficeOpen = () => {
    try {
      const now = new Date();
      const cairoParts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Cairo',
        hour: 'numeric',
        weekday: 'short',
        hour12: false,
      }).formatToParts(now);
      const hour = parseInt(cairoParts.find((p) => p.type === 'hour')?.value || '0', 10);
      const weekday = cairoParts.find((p) => p.type === 'weekday')?.value || '';
      if (weekday === 'Fri') return false;
      return hour >= 10 && hour < 19;
    } catch {
      return true;
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) {
      newErrors.name = isRtl ? 'يرجى إدخال الاسم الكامل.' : 'Please provide your full name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = isRtl ? 'البريد الإلكتروني مطلوب.' : 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = isRtl
        ? 'يرجى إدخال بريد إلكتروني صحيح.'
        : 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = isRtl
        ? 'يرجى إخبارنا كيف يمكننا مساعدتك في التخطيط لرحلتك.'
        : 'Please let us know how we can help with your vacation.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const tripTypeLabels: { ar: Record<string, string>; en: Record<string, string> } = {
    ar: {
      umrah: 'عمرة',
      hajj: 'حج',
      flight: 'تذاكر طيران',
      visa: 'تأشيرات',
      couple: 'زوجان / شهر عسل',
      family: 'عائلة مع أطفال',
      group: 'مجموعة خاصة / أصدقاء',
      solo: 'رحلة فردية',
    },
    en: {
      umrah: 'Umrah',
      hajj: 'Hajj',
      flight: 'Flight tickets',
      visa: 'Visas',
      couple: 'Couple / Honeymoon',
      family: 'Family with Children',
      group: 'Private Group / Friends',
      solo: 'Solo traveller',
    },
  };

  const selectedProgrammeLabel = formData.selectedPackageId
    ? EXPERIENCES.find((exp) => exp.id === formData.selectedPackageId)?.title[lang] || ''
    : '';

  const buildInquiryUrl = (reference: string) => {
    const lines = isRtl
      ? [
          `استفسار من موقع وايت بالاس (${reference})`,
          `الاسم: ${formData.name}`,
          `الموبايل: ${formData.phone}`,
          `الإيميل: ${formData.email}`,
          `نوع الطلب: ${tripTypeLabels.ar[formData.partyType] || formData.partyType}`,
          selectedProgrammeLabel ? `البرنامج: ${selectedProgrammeLabel}` : '',
          formData.message ? `التفاصيل: ${formData.message}` : '',
        ]
      : [
          `Website inquiry (${reference})`,
          `Name: ${formData.name}`,
          `Phone: ${formData.phone}`,
          `Email: ${formData.email}`,
          `Request type: ${tripTypeLabels.en[formData.partyType] || formData.partyType}`,
          selectedProgrammeLabel ? `Programme: ${selectedProgrammeLabel}` : '',
          formData.message ? `Details: ${formData.message}` : '',
        ];

    return `${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
      lines.filter(Boolean).join('\n')
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const generatedCode = `WP-${Math.floor(1000 + Math.random() * 9000)}`;
    window.open(buildInquiryUrl(generatedCode), '_blank', 'noopener');
    setSubmittedRef(generatedCode);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      partyType: 'umrah',
      selectedPackageId: '',
      message: '',
    });
    setErrors({});
    setSubmittedRef(null);
    onClearInquiryPackage();
  };

  const openNow = isOfficeOpen();

  return (
    <section id="contact" className="py-24 bg-white border-t border-neutral-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-3 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            {isRtl ? 'تواصل معنا' : 'Get in Touch'}
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight'
            } text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl ? 'اتصل بنا — يسعدنا دائماً سماعك!' : "Contact Us — We'd love to hear from you!"}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            {isRtl
              ? 'هل لديك سؤال حول خدماتنا؟ أم ترغب في معرفة كيف يمكننا تصميم عطلتك القادمة خصيصاً لك؟ يسعدنا تواصلك معنا في أي وقت!'
              : "Have a question about our services? Want to see if your particular vacation is one we can help with? We'd love to hear from you!"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Start Column: Office & Agency Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#FAF9F6] p-8 rounded-2xl border border-neutral-200/90 shadow-xs space-y-6">
              <div>
                <div
                  className={`text-xs font-semibold text-[#b08d46] mb-1 ${
                    isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
                  }`}
                >
                  {isRtl ? 'المقر الرئيسي للوكالة' : 'Travel Agency Headquarters'}
                </div>
                <h3 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-2xl font-bold text-neutral-900`}>
                  {AGENCY_INFO.name[lang]}
                </h3>
              </div>

              {/* Physical Location */}
              <div className="space-y-2">
                <div className="flex items-start gap-3 text-neutral-700">
                  <MapPin className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <div
                      className={`text-xs text-neutral-400 font-semibold ${
                        isRtl ? '' : 'uppercase tracking-wider'
                      }`}
                    >
                      {isRtl ? 'عنوان المكتب' : 'Office Address'}
                    </div>
                    <div className="text-sm font-medium text-neutral-900 leading-snug">
                      {AGENCY_INFO.address[lang]}
                    </div>
                  </div>
                </div>

                <div className="pt-2 ps-8">
                  <a
                    href={AGENCY_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 hover:text-[#b08d46] transition-colors underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'الحصول على الاتجاهات' : 'Get directions'}</span>
                  </a>
                </div>
              </div>

              {/* Phone & Direct Messaging */}
              <div className="space-y-2 pt-4 border-t border-neutral-200">
                <div className="flex items-start gap-3 text-neutral-700">
                  <Phone className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <div
                      className={`text-xs text-neutral-400 font-semibold ${
                        isRtl ? '' : 'uppercase tracking-wider'
                      }`}
                    >
                      {isRtl ? 'الهاتف والواتساب' : 'Telephone & WhatsApp'}
                    </div>
                    <a
                      href={`tel:${AGENCY_INFO.phone}`}
                      dir="ltr"
                      className="text-base font-bold text-neutral-900 hover:text-[#b08d46] transition-colors font-mono tabular-nums inline-block"
                    >
                      {AGENCY_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>

                <div className="pt-2 ps-8">
                  <a
                    href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
                      isRtl
                        ? 'مرحباً وايت بالاس للسياحة، أرغب في الاستفسار عن عطلة مصممة خصيصاً.'
                        : 'Hello White Palace Tours, I would like to inquire about a tailored vacation.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>
                      {isRtl ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}{' '}
                      <span dir="ltr">({AGENCY_INFO.phoneFormatted})</span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="pt-4 border-t border-neutral-200 flex items-start gap-3 text-neutral-700">
                <Clock className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
                <div className="w-full">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs text-neutral-400 font-semibold ${
                        isRtl ? '' : 'uppercase tracking-wider'
                      }`}
                    >
                      {isRtl ? 'مواعيد العمل' : 'Hours'}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-sm ${
                        openNow
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-neutral-200 text-neutral-700'
                      }`}
                    >
                      {openNow
                        ? isRtl
                          ? 'مفتوح الآن'
                          : 'Open Now'
                        : isRtl
                        ? 'مغلق الآن'
                        : 'Closed Now'}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 mt-0.5">
                    {AGENCY_INFO.workingHours.days[lang]}
                  </div>
                  <div className="text-xs text-neutral-600 mt-0.5">
                    <span className="font-mono tabular-nums" dir="ltr">
                      {AGENCY_INFO.workingHours.time}
                    </span>{' '}
                    ({AGENCY_INFO.workingHours.timezone[lang]})
                  </div>
                  <div className="text-xs text-neutral-500 mt-0.5">
                    {AGENCY_INFO.workingHours.closed[lang]}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Office Location Card */}
            <div className="rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 p-4 text-xs text-neutral-600 flex items-center justify-between gap-4">
              <div>
                <span className="font-semibold text-neutral-900 block">
                  {isRtl ? 'فرع مدينة 6 أكتوبر' : '6th of October Location'}
                </span>
                <span>{AGENCY_INFO.shortAddress[lang]}</span>
              </div>
              <a
                href={AGENCY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-white border border-neutral-200 text-neutral-900 rounded-lg text-xs font-medium hover:bg-neutral-50 transition-colors shrink-0"
              >
                {isRtl ? 'عرض على الخريطة' : 'View on Map'}
              </a>
            </div>
          </div>

          {/* End Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-neutral-200/90 shadow-lg">
              <div className="mb-8">
                <div
                  className={`text-xs font-semibold text-[#b08d46] mb-1 ${
                    isRtl ? 'tracking-normal' : 'uppercase tracking-widest'
                  }`}
                >
                  {isRtl ? 'استفسار سريع' : 'Quick enquiry'}
                </div>
                <h3
                  className={`${
                    isRtl ? 'font-cairo' : 'font-serif'
                  } text-2xl sm:text-3xl font-bold text-neutral-900`}
                >
                  {isRtl ? 'كلمنا على واتساب' : 'Message us on WhatsApp'}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                  {isRtl
                    ? 'اكتب بياناتك، وهنبعتلك على واتساب وهنرد عليك خلال مواعيد العمل.'
                    : 'Leave your details and we will reply on WhatsApp during working hours.'}
                </p>
              </div>

              {submittedRef ? (
                <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 space-y-4 animate-in fade-in zoom-in-95">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                    <div>
                      <h4 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-lg font-bold`}>
                        {isRtl ? 'استفسارك جاهز على واتساب' : 'Your inquiry is ready on WhatsApp'}
                      </h4>
                      <p className="text-xs text-emerald-800">
                        {isRtl ? 'الرقم المرجعي:' : 'Reference Number:'}{' '}
                        <span className="font-mono font-bold tracking-wider" dir="ltr">
                          {submittedRef}
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-emerald-900 leading-relaxed">
                    {isRtl ? (
                      <>
                        فتحنالك واتساب الشركة ومكتوب فيه كل بياناتك يا{' '}
                        <strong className="font-semibold">{formData.name}</strong>، محتاج بس تضغط
                        إرسال هناك. لو مفتحش، اضغط الزرار اللي تحت.
                      </>
                    ) : (
                      <>
                        We opened WhatsApp with your details,{' '}
                        <strong className="font-semibold">{formData.name}</strong>. Just press send
                        there. If it did not open, use the button below.
                      </>
                    )}
                  </p>

                  <div className="pt-3 border-t border-emerald-200/60 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={buildInquiryUrl(submittedRef)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{isRtl ? 'افتح واتساب' : 'Open WhatsApp'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs text-emerald-900 hover:underline font-medium cursor-pointer"
                    >
                      {isRtl ? 'إرسال استفسار آخر' : 'Send another inquiry'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="name"
                      className={`block text-xs font-semibold text-neutral-700 mb-1.5 ${
                        isRtl ? '' : 'uppercase tracking-wider'
                      }`}
                    >
                      {isRtl ? 'الاسم' : 'Name'}{' '}
                      <span className="text-neutral-400 font-normal">
                        {isRtl ? '(الاسم الكامل)' : '(Full name)'}
                      </span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={isRtl ? 'مثال: سارة منصور' : 'e.g. Sarah Mansoor'}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-red-400 focus:ring-red-200 bg-red-50/20'
                          : 'border-neutral-200 focus:border-[#c5a059] focus:ring-[#c5a059]/20'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email & Phone Split */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className={`block text-xs font-semibold text-neutral-700 mb-1.5 ${
                          isRtl ? '' : 'uppercase tracking-wider'
                        }`}
                      >
                        {isRtl ? 'البريد الإلكتروني' : 'Email'} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        dir="ltr"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@example.com"
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 transition-all ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-200 bg-red-50/20'
                            : 'border-neutral-200 focus:border-[#c5a059] focus:ring-[#c5a059]/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className={`block text-xs font-semibold text-neutral-700 mb-1.5 ${
                          isRtl ? '' : 'uppercase tracking-wider'
                        }`}
                      >
                        {isRtl ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        dir="ltr"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+20 ..."
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Party Type & Experience Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="partyType"
                        className={`block text-xs font-semibold text-neutral-700 mb-1.5 ${
                          isRtl ? '' : 'uppercase tracking-wider'
                        }`}
                      >
                        {isRtl ? 'نوع الطلب' : 'Request Type'}
                      </label>
                      <select
                        id="partyType"
                        name="partyType"
                        value={formData.partyType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 text-sm text-neutral-900 focus:outline-hidden focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20 transition-all bg-white"
                      >
                        <option value="umrah">{isRtl ? 'عمرة' : 'Umrah'}</option>
                        <option value="hajj">{isRtl ? 'حج' : 'Hajj'}</option>
                        <option value="flight">{isRtl ? 'تذاكر طيران' : 'Flight tickets'}</option>
                        <option value="visa">{isRtl ? 'تأشيرات' : 'Visas'}</option>
                        <option value="couple">{isRtl ? 'زوجان / شهر عسل' : 'Couple / Honeymoon'}</option>
                        <option value="family">{isRtl ? 'عائلة مع أطفال' : 'Family with Children'}</option>
                        <option value="group">
                          {isRtl ? 'مجموعة خاصة / أصدقاء' : 'Private Group / Friends'}
                        </option>
                        <option value="solo">{isRtl ? 'رحلة فردية فاخرة' : 'Solo Explorer'}</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="selectedPackageId"
                        className={`block text-xs font-semibold text-neutral-700 mb-1.5 ${
                          isRtl ? '' : 'uppercase tracking-wider'
                        }`}
                      >
                        {isRtl ? 'البرنامج المختار' : 'Selected Experience'}
                      </label>
                      <select
                        id="selectedPackageId"
                        name="selectedPackageId"
                        value={formData.selectedPackageId}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 text-sm text-neutral-900 focus:outline-hidden focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20 transition-all bg-white"
                      >
                        <option value="">
                          {isRtl ? 'برنامج مخصص حسب رغبتك' : 'General Custom Itinerary'}
                        </option>
                        {EXPERIENCES.map((exp) => (
                          <option key={exp.id} value={exp.id}>
                            {exp.title[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor="message"
                      className={`block text-xs font-semibold text-neutral-700 mb-1.5 ${
                        isRtl ? '' : 'uppercase tracking-wider'
                      }`}
                    >
                      {isRtl ? 'رسالتك' : 'Message'} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={
                        isRtl
                          ? 'أخبرنا عن مواعيد السفر المقترحة، وجهتك المفضلة، وأي طلبات خاصة...'
                          : 'Tell us about your desired travel dates, dreams, and any special requests...'
                      }
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 transition-all ${
                        errors.message
                          ? 'border-red-400 focus:ring-red-200 bg-red-50/20'
                          : 'border-neutral-200 focus:border-[#c5a059] focus:ring-[#c5a059]/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isRtl ? 'إلغاء' : 'Cancel'}</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-7 py-3 bg-[#c5a059] hover:bg-[#b08d46] text-neutral-950 font-semibold text-xs sm:text-sm rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? (
                        <span>{isRtl ? 'جاري إرسال الطلب...' : 'Sending Request...'}</span>
                      ) : (
                        <>
                          <span>{isRtl ? 'إرسال' : 'Send'}</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
