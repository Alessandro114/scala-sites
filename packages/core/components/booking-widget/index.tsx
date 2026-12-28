'use client'

import { useState, useId } from 'react'
import type { BookingSlot, Locale } from '../../lib/types'
import { t } from '../../lib/i18n'
import { trackBooking, trackBookingComplete } from '../../lib/analytics'

interface BookingWidgetProps {
  locale?: Locale
  slots?: BookingSlot[]
  onSubmit?: (data: {
    date: string
    time: string
    name: string
    phone: string
    email?: string
    guests?: number
    notes?: string
  }) => Promise<void>
  showGuestCount?: boolean
  maxGuests?: number
  socialProof?: { count: number; label: string }
  vertical?: string
  accentColor?: string
  /** Heading of the form. */
  title?: string
  /** Fixed times offered; when given, the time is chosen from this list. */
  times?: string[]
  /** Sector choice, e.g. { label: 'Service', options: [...] }. */
  choice?: { label: string; options: string[] }
  /** One extra required text field, e.g. the pet's name. */
  extraLabel?: string
  submitLabel?: string
}

export function BookingWidget({
  locale = 'en',
  slots = [],
  onSubmit,
  showGuestCount,
  maxGuests = 10,
  vertical = 'general',
  accentColor = '#000',
  title,
  times,
  choice,
  extraLabel,
  submitLabel,
}: BookingWidgetProps) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [guests, setGuests] = useState(2)
  const [notes, setNotes] = useState('')
  const [picked, setPicked] = useState('')
  const [extra, setExtra] = useState('')
  const [step, setStep] = useState<'form' | 'confirming' | 'done'>('form')

  const id = useId()
  const askGuests = showGuestCount ?? /^(dine|winebar|catering|event|bnb|travel|tour|vineyard|brewery|cafe|sushi)/.test(vertical)
  const availableSlots = slots.filter(s => s.date === date && s.available)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!onSubmit) return
    setStep('confirming')
    trackBooking(vertical)
    try {
      await onSubmit({ date, time, name, phone, email, guests, notes: [picked, extra, notes].filter(Boolean).join(' · ') })
      setStep('done')
      trackBookingComplete(vertical)
    } catch {
      setStep('form')
    }
  }

  if (step === 'done') {
    return (
      <div className="bg-white text-gray-900 rounded-2xl shadow-xl p-8 text-center max-w-md mx-auto">
        <div className="text-5xl mb-4 text-green-500">&#10003;</div>
        <h3 className="text-2xl font-bold mb-2">{t('booking.confirmed', locale)}</h3>
        <p className="text-gray-600">{t('booking.whatsappReminder', locale)}</p>
      </div>
    )
  }

  return (
    <div className="bg-white text-gray-900 [color-scheme:light] rounded-2xl shadow-xl p-6 md:p-8 max-w-md mx-auto">
      <h3 className="text-2xl font-bold mb-6">{title ?? t('booking.title', locale)}</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {choice && (
          <div>
            <label htmlFor={`${id}-choice`} className="block text-sm font-medium text-gray-700 mb-1">{choice.label}</label>
            <select id={`${id}-choice`} required value={picked} onChange={e => setPicked(e.target.value)} className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent bg-white">
              <option value="" disabled>Choose…</option>
              {choice.options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        )}

        {/* Date */}
        <div>
          <label htmlFor={`${id}-date`} className="block text-sm font-medium text-gray-700 mb-1">
            {t('booking.date', locale)}
          </label>
          <input
            id={`${id}-date`}
            type="date"
            required
            value={date}
            onChange={e => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
          />
        </div>

        {times && (
          <div>
            <label htmlFor={`${id}-time`} className="block text-sm font-medium text-gray-700 mb-1">{t('booking.time', locale)}</label>
            <select id={`${id}-time`} required value={time} onChange={e => setTime(e.target.value)} className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent bg-white">
              <option value="" disabled>Choose a time…</option>
              {times.map(x => <option key={x} value={x}>{x}</option>)}
            </select>
          </div>
        )}

        {/* Time slot picker or free input */}
        {times ? null : date && availableSlots.length > 0 ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('booking.time', locale)}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {availableSlots.map(slot => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setTime(slot.time)}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    time === slot.time
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {slot.time}
                  {slot.spotsLeft !== undefined && slot.spotsLeft <= 3 && (
                    <span className="block text-xs text-amber-600 font-normal mt-0.5">
                      {t('booking.spotsLeft', locale, { count: slot.spotsLeft })}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ) : date ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('booking.time', locale)}
            </label>
            <input
              type="time"
              aria-label={t('booking.time', locale)}
              required
              value={time}
              onChange={e => setTime(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
        ) : null}

        {/* Guest count */}
        {askGuests && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('booking.guests', locale)}
            </label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Fewer guests"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-lg hover:bg-gray-100 transition-colors"
              >
                -
              </button>
              <span className="text-xl font-semibold w-8 text-center">{guests}</span>
              <button
                type="button"
                aria-label="More guests"
                onClick={() => setGuests(Math.min(maxGuests, guests + 1))}
                className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-lg hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Name */}
        <div>
          <label htmlFor={`${id}-name`} className="block text-sm font-medium text-gray-700 mb-1">
            {t('booking.name', locale)}
          </label>
          <input
            id={`${id}-name`}
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor={`${id}-phone`} className="block text-sm font-medium text-gray-700 mb-1">
            {t('booking.phone', locale)}
          </label>
          <input
            id={`${id}-phone`}
            type="tel"
            required
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input id={`${id}-email`} type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent bg-white" />
        </div>

        {extraLabel && (
          <div>
            <label htmlFor={`${id}-extra`} className="block text-sm font-medium text-gray-700 mb-1">{extraLabel}</label>
            <input id={`${id}-extra`} type="text" required value={extra} onChange={e => setExtra(e.target.value)} className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent bg-white" />
          </div>
        )}

        {/* Notes */}
        <div>
          <label htmlFor={`${id}-notes`} className="block text-sm font-medium text-gray-700 mb-1">
            {t('booking.notes', locale)}
          </label>
          <textarea
            id={`${id}-notes`}
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={2}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={step === 'confirming'}
          style={{ backgroundColor: accentColor }}
          className="w-full py-4 rounded-lg font-semibold text-lg text-white transition-opacity disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
        >
          {step === 'confirming' ? '...' : submitLabel ?? t('booking.submit', locale)}
        </button>
        <p className="text-xs text-gray-600 text-center">Demo form: nothing is sent.</p>
      </form>
    </div>
  )
}
