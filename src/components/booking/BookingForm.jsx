import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useNavigate } from 'react-router-dom'
import { bookingSchema, getTodayDate } from '../utils/validation'
import { fetchAvailableTimes, submitBooking } from '../services/bookingAPI'
import styles from './BookingForm.module.css'

function BookingForm() {
    const [availableTimes, setAvailableTimes] = useState([])
    const [isLoadingTimes, setIsLoadingTimes] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(bookingSchema),
        defaultValues: {
            date: getTodayDate(),
            guests: 2,
            occasion: 'other'
        }
    })

    const selectedDate = watch('date')

    // Fetch available times when date changes
    useEffect(() => {
        const loadAvailableTimes = async () => {
            if (selectedDate) {
                setIsLoadingTimes(true)
                try {
                    const times = await fetchAvailableTimes(selectedDate)
                    setAvailableTimes(times)
                } catch (error) {
                    console.error('Error fetching available times:', error)
                    setAvailableTimes([])
                } finally {
                    setIsLoadingTimes(false)
                }
            }
        }

        loadAvailableTimes()
    }, [selectedDate])

    const onSubmit = async (data) => {
        setIsSubmitting(true)
        try {
            const response = await submitBooking(data)
            if (response.success) {
                // Navigate to confirmation page with booking ID
                navigate(`/confirmation?id=${response.booking.id}`, {
                    state: { booking: response.booking }
                })
            }
        } catch (error) {
            console.error('Error submitting booking:', error)
            alert('There was an error submitting your booking. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form className={styles.bookingForm} onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className={styles.formSection}>
                <h3>Reservation Details</h3>

                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="date">
                            Date <span className={styles.required}>*</span>
                        </label>
                        <input
                            type="date"
                            id="date"
                            min={getTodayDate()}
                            {...register('date')}
                            className={errors.date ? styles.inputError : ''}
                            aria-required="true"
                            aria-invalid={errors.date ? 'true' : 'false'}
                            aria-describedby={errors.date ? 'date-error' : undefined}
                        />
                        {errors.date && (
                            <span id="date-error" className={styles.errorMessage} role="alert">
                                {errors.date.message}
                            </span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="time">
                            Time <span className={styles.required}>*</span>
                        </label>
                        <select
                            id="time"
                            {...register('time')}
                            className={errors.time ? styles.inputError : ''}
                            disabled={isLoadingTimes || availableTimes.length === 0}
                            aria-required="true"
                            aria-invalid={errors.time ? 'true' : 'false'}
                            aria-describedby={errors.time ? 'time-error' : undefined}
                        >
                            <option value="">Select a time</option>
                            {availableTimes.map(time => (
                                <option key={time} value={time}>
                                    {time}
                                </option>
                            ))}
                        </select>
                        {isLoadingTimes && (
                            <span className={styles.loadingText}>Loading available times...</span>
                        )}
                        {!isLoadingTimes && availableTimes.length === 0 && (
                            <span className={styles.warningText}>No available times for this date</span>
                        )}
                        {errors.time && (
                            <span id="time-error" className={styles.errorMessage} role="alert">
                                {errors.time.message}
                            </span>
                        )}
                    </div>
                </div>

                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="guests">
                            Number of Guests <span className={styles.required}>*</span>
                        </label>
                        <select
                            id="guests"
                            {...register('guests')}
                            className={errors.guests ? styles.inputError : ''}
                            aria-required="true"
                            aria-invalid={errors.guests ? 'true' : 'false'}
                            aria-describedby={errors.guests ? 'guests-error' : undefined}
                        >
                            {[...Array(10)].map((_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                                </option>
                            ))}
                        </select>
                        {errors.guests && (
                            <span id="guests-error" className={styles.errorMessage} role="alert">
                                {errors.guests.message}
                            </span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="occasion">
                            Occasion <span className={styles.required}>*</span>
                        </label>
                        <select
                            id="occasion"
                            {...register('occasion')}
                            className={errors.occasion ? styles.inputError : ''}
                            aria-required="true"
                            aria-invalid={errors.occasion ? 'true' : 'false'}
                            aria-describedby={errors.occasion ? 'occasion-error' : undefined}
                        >
                            <option value="">Select an occasion</option>
                            <option value="birthday">Birthday</option>
                            <option value="anniversary">Anniversary</option>
                            <option value="business">Business Meeting</option>
                            <option value="date">Date Night</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.occasion && (
                            <span id="occasion-error" className={styles.errorMessage} role="alert">
                                {errors.occasion.message}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className={styles.formSection}>
                <h3>Contact Information</h3>

                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="firstName">
                            First Name <span className={styles.required}>*</span>
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            {...register('firstName')}
                            className={errors.firstName ? styles.inputError : ''}
                            aria-required="true"
                            aria-invalid={errors.firstName ? 'true' : 'false'}
                            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                            placeholder="John"
                        />
                        {errors.firstName && (
                            <span id="firstName-error" className={styles.errorMessage} role="alert">
                                {errors.firstName.message}
                            </span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="lastName">
                            Last Name <span className={styles.required}>*</span>
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            {...register('lastName')}
                            className={errors.lastName ? styles.inputError : ''}
                            aria-required="true"
                            aria-invalid={errors.lastName ? 'true' : 'false'}
                            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                            placeholder="Doe"
                        />
                        {errors.lastName && (
                            <span id="lastName-error" className={styles.errorMessage} role="alert">
                                {errors.lastName.message}
                            </span>
                        )}
                    </div>
                </div>

                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">
                            Email <span className={styles.required}>*</span>
                        </label>
                        <input
                            type="email"
                            id="email"
                            {...register('email')}
                            className={errors.email ? styles.inputError : ''}
                            aria-required="true"
                            aria-invalid={errors.email ? 'true' : 'false'}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            placeholder="john.doe@example.com"
                        />
                        {errors.email && (
                            <span id="email-error" className={styles.errorMessage} role="alert">
                                {errors.email.message}
                            </span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="phone">
                            Phone Number <span className={styles.required}>*</span>
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            {...register('phone')}
                            className={errors.phone ? styles.inputError : ''}
                            aria-required="true"
                            aria-invalid={errors.phone ? 'true' : 'false'}
                            aria-describedby={errors.phone ? 'phone-error' : undefined}
                            placeholder="(123) 456-7890"
                        />
                        {errors.phone && (
                            <span id="phone-error" className={styles.errorMessage} role="alert">
                                {errors.phone.message}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className={styles.formSection}>
                <div className={styles.formGroup}>
                    <label htmlFor="specialRequests">
                        Special Requests (Optional)
                    </label>
                    <textarea
                        id="specialRequests"
                        {...register('specialRequests')}
                        className={errors.specialRequests ? styles.inputError : ''}
                        rows="4"
                        aria-invalid={errors.specialRequests ? 'true' : 'false'}
                        aria-describedby={errors.specialRequests ? 'specialRequests-error' : undefined}
                        placeholder="Any dietary restrictions or special accommodations?"
                    />
                    {errors.specialRequests && (
                        <span id="specialRequests-error" className={styles.errorMessage} role="alert">
                            {errors.specialRequests.message}
                        </span>
                    )}
                </div>
            </div>

            <div className={styles.formActions}>
                <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={isSubmitting || availableTimes.length === 0}
                >
                    {isSubmitting ? 'Submitting...' : 'Reserve Table'}
                </button>
            </div>
        </form>
    )
}

export default BookingForm
