import React, { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import { FAQ_ITEMS, REGIONAL_HUBS } from '../data/brandData';
import {
  searchRegionalHubs,
  validateContactForm,
  type ContactFormValues,
} from '../utils/menuLogic';

interface ContactPageProps {
  selectedHubId: string;
  onSelectHub: (hubId: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  selectedHubId,
  onSelectHub,
}) => {
  const [cityQuery, setCityQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    city: '',
    topic: 'General Question',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const matchingHubs = useMemo(
    () => searchRegionalHubs(REGIONAL_HUBS, cityQuery),
    [cityQuery]
  );

  const activeHub =
    matchingHubs.find((h) => h.id === selectedHubId) ??
    matchingHubs[0] ??
    REGIONAL_HUBS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formValues);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      setFormSubmitted(false);
      return;
    }
    setFormErrors({});
    setFormSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-2">
            Restaurants &amp; Customer Care
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#27251F] text-balance">
            Find a Restaurant &amp; Contact Us
          </h1>
          <p className="mt-3 text-base text-[#5E5A52] max-w-2xl leading-relaxed">
            Search major French cities and regions to explore available services, check official restaurant opening hours on mcdonalds.fr, or send a question to our customer care team.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* 1. Interactive France Restaurant Discovery & Map */}
        <section aria-label="Restaurant locator">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Search & City List */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <label
                  htmlFor="restaurant-city-search"
                  className="block text-xs font-bold uppercase tracking-wide text-[#5E5A52] mb-2"
                >
                  Search by French city or postcode
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#5E5A52] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="restaurant-city-search"
                    type="search"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder="Try Paris, 75001, Strasbourg, Lyon, Marseille..."
                    className="w-full bg-white border border-[#E6E3DC] rounded-md pl-10 pr-4 py-3 text-sm text-[#27251F] focus:outline-2 focus:outline-[#DA291C]"
                  />
                </div>
              </div>

              {matchingHubs.length === 0 ? (
                <div className="border border-[#E6E3DC] rounded-lg p-6 bg-[#FAF9F6] space-y-3">
                  <p className="font-display text-base font-bold text-[#27251F]">
                    No regional hub matched &ldquo;{cityQuery}&rdquo;
                  </p>
                  <p className="text-xs text-[#5E5A52]">
                    Use the official McDonald&apos;s France restaurant locator to look up every town and postcode across France.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setCityQuery('')}
                      className="text-xs font-bold text-[#DA291C] hover:underline cursor-pointer"
                    >
                      Show all cities
                    </button>
                    <a
                      href="https://www.mcdonalds.fr/restaurants"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#27251F] underline"
                    >
                      <span>Open mcdonalds.fr/restaurants</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matchingHubs.map((hub) => {
                    const selected = activeHub.id === hub.id;
                    return (
                      <button
                        key={hub.id}
                        type="button"
                        onClick={() => onSelectHub(hub.id)}
                        className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#DA291C] bg-[#FAF9F6]'
                            : 'border-[#E6E3DC] bg-white hover:border-[#27251F]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-extrabold text-[#27251F]">
                            {hub.city}
                          </span>
                          <span className="text-xs font-bold tabular-nums text-[#DA291C]">
                            {hub.postcodePrefix}
                          </span>
                        </div>
                        <p className="text-xs text-[#5E5A52] mt-1">{hub.region}</p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Interactive France Map & Active Hub Details */}
            <div className="lg:col-span-6 border border-[#E6E3DC] rounded-lg overflow-hidden bg-[#FAF9F6]">
              <div className="p-6 bg-[#27251F] text-white">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#FFC72C]">
                      Interactive France Hub Map
                    </p>
                    <h2 className="font-display text-xl font-extrabold mt-0.5">
                      {activeHub.city} ({activeHub.postcodePrefix})
                    </h2>
                  </div>
                  <span className="text-xs text-white/75">{activeHub.region}</span>
                </div>

                {/* Stylized Interactive Map of Metropolitan France */}
                <div className="relative bg-white/5 border border-white/15 rounded-lg p-4">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full max-w-[340px] mx-auto h-64"
                    role="group"
                    aria-label="Interactive regional map of France showing McDonald's city hubs"
                  >
                    {/* Simplified France Hexagon Outline */}
                    <polygon
                      points="52,6 68,14 88,30 82,58 90,78 70,88 44,86 24,72 26,48 12,34 32,20"
                      fill="#27251F"
                      stroke="#FFC72C"
                      strokeWidth="1.5"
                    />
                    {REGIONAL_HUBS.map((hub) => {
                      const isCurrent = hub.id === activeHub.id;
                      return (
                        <g
                          key={hub.id}
                          onClick={() => onSelectHub(hub.id)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${hub.city}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onSelectHub(hub.id);
                            }
                          }}
                        >
                          <circle
                            cx={hub.mapX}
                            cy={hub.mapY}
                            r={isCurrent ? 4.2 : 2.8}
                            fill={isCurrent ? '#FFC72C' : '#DA291C'}
                            stroke="#FFFFFF"
                            strokeWidth="1"
                          />
                          <text
                            x={hub.mapX}
                            y={hub.mapY - 5}
                            textAnchor="middle"
                            fill={isCurrent ? '#FFC72C' : '#FFFFFF'}
                            fontSize="3.6"
                            fontWeight={isCurrent ? '800' : '600'}
                          >
                            {hub.city.split(' ')[0]}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[#27251F]">
                    Regional Service Overview
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#5E5A52]">
                    {activeHub.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#DA291C] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#E6E3DC]">
                  <p className="text-xs font-semibold text-[#5E5A52]">
                    Services available in {activeHub.city}:{' '}
                    <span className="text-[#27251F]">
                      {activeHub.services.join(' · ')}
                    </span>
                  </p>
                  <p className="text-xs text-[#5E5A52] mt-2">
                    Exact street addresses, drive-thru schedules, and holiday opening hours vary by restaurant and are verified live on the official locator.
                  </p>
                </div>

                <a
                  href={`https://www.mcdonalds.fr/restaurants`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#DA291C] hover:bg-[#B51E13] text-white px-5 py-3 rounded-md text-xs font-bold transition-colors"
                >
                  <span>Verify Exact Addresses &amp; Hours on mcdonalds.fr</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FAQ & Customer Inquiry Form */}
        <section
          id="faq"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-[#E6E3DC]"
        >
          {/* Frequently Asked Questions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-1">
                Common Questions
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#27251F]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-[#E6E3DC] border-t border-b border-[#E6E3DC]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqId(isOpen ? '' : item.id)
                      }
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer"
                    >
                      <span className="font-display text-base font-bold text-[#27251F]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5E5A52] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-[#5E5A52] leading-relaxed">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Customer Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="border border-[#E6E3DC] rounded-lg p-6 sm:p-8 bg-[#FAF9F6]">
              <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C] mb-1">
                Direct Message
              </p>
              <h2 className="font-display text-2xl font-extrabold text-[#27251F]">
                Send an Inquiry
              </h2>
              <p className="text-xs text-[#5E5A52] mt-1 mb-6">
                Questions about ingredients, local services, or restaurant visits.
              </p>

              {formSubmitted ? (
                <div className="bg-white border border-[#E6E3DC] rounded-lg p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#DA291C]">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <h3 className="font-display text-lg font-extrabold text-[#27251F]">
                      Inquiry Received
                    </h3>
                  </div>
                  <p className="text-sm text-[#5E5A52] leading-relaxed">
                    Thank you, <strong className="text-[#27251F]">{formValues.name}</strong>. Your message regarding <strong className="text-[#27251F]">{formValues.topic}</strong> ({formValues.city}) has been logged for review.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormValues({
                        name: '',
                        email: '',
                        city: '',
                        topic: 'General Question',
                        message: '',
                      });
                    }}
                    className="bg-[#27251F] text-white px-4 py-2 rounded-md text-xs font-bold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-[#27251F] mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formValues.name}
                      onChange={(e) =>
                        setFormValues({ ...formValues, name: e.target.value })
                      }
                      className="w-full bg-white border border-[#E6E3DC] rounded-md px-3.5 py-2.5 text-sm text-[#27251F]"
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-xs font-semibold text-[#DA291C]">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[#27251F] mb-1"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formValues.email}
                        onChange={(e) =>
                          setFormValues({ ...formValues, email: e.target.value })
                        }
                        className="w-full bg-white border border-[#E6E3DC] rounded-md px-3.5 py-2.5 text-sm text-[#27251F]"
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-xs font-semibold text-[#DA291C]">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-city"
                        className="block text-xs font-bold text-[#27251F] mb-1"
                      >
                        City or Postcode
                      </label>
                      <input
                        id="contact-city"
                        type="text"
                        value={formValues.city}
                        onChange={(e) =>
                          setFormValues({ ...formValues, city: e.target.value })
                        }
                        placeholder="e.g. Paris 75008"
                        className="w-full bg-white border border-[#E6E3DC] rounded-md px-3.5 py-2.5 text-sm text-[#27251F]"
                      />
                      {formErrors.city && (
                        <p className="mt-1 text-xs font-semibold text-[#DA291C]">
                          {formErrors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-bold text-[#27251F] mb-1"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={formValues.topic}
                      onChange={(e) =>
                        setFormValues({ ...formValues, topic: e.target.value })
                      }
                      className="w-full bg-white border border-[#E6E3DC] rounded-md px-3.5 py-2.5 text-sm text-[#27251F]"
                    >
                      <option value="General Question">General Question</option>
                      <option value="Allergen & Ingredient Info">
                        Allergen &amp; Ingredient Info
                      </option>
                      <option value="Restaurant Experience">
                        Restaurant Experience
                      </option>
                      <option value="Happy Meal & Family">
                        Happy Meal &amp; Family
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[#27251F] mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formValues.message}
                      onChange={(e) =>
                        setFormValues({ ...formValues, message: e.target.value })
                      }
                      className="w-full bg-white border border-[#E6E3DC] rounded-md px-3.5 py-2.5 text-sm text-[#27251F]"
                    />
                    {formErrors.message && (
                      <p className="mt-1 text-xs font-semibold text-[#DA291C]">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#DA291C] hover:bg-[#B51E13] text-white py-3 px-6 rounded-md text-sm font-bold transition-colors cursor-pointer"
                  >
                    Submit Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
