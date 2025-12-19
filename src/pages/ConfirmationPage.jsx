import { useEffect, useState } from 'react'
import { useLocation, useSearchParams, Link } from 'react-router-dom'
import { getBookingById } from '../services/bookingAPI'
import { formatOccasion } from '../utils/validation'
import styles from './ConfirmationPage.module.css'

function ConfirmationPage() {
    const location = useLocation()
    const [searchParams] = useSearchParams()
    const [booking, setBooking] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Try to get booking from state first (passed from form submission)
        if (location.state?.booking) {
            setBooking(location.state.booking)
            setLoading(false)
        } else {
            // Otherwise fetch by ID from URL parameter
            const bookingId = searchParams.get('id')
            if (bookingId) {
                fetchBooking(bookingId)
            } else {
                setLoading(false)
            }
        }
    }, [location.state, searchParams])

    const fetchBooking = async (id) => {
        try {
            const data = await getBookingById(id)
            setBooking(data)
        } catch (error) {
            console.error('Error fetching booking:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className={styles.confirmationPage}>
                <div className="container">
                    <div className={styles.loadingState}>
                        <p>Loading your reservation...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (!booking) {
        return (
            <div className={styles.confirmationPage}>
                <div className="container">
                    <div className={styles.errorState}>
                        <h1>❌ Reservation Not Found</h1>
                        <p>We couldn't find your reservation. Please try again or contact us.</p>
                        <Link to="/booking" className={styles.ctaBtn}>
                            Make a New Reservation
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <div className={styles.confirmationPage}>
            <section className={styles.confirmationHeader}>
                <div className="container">
                    <div className={styles.successIcon}>✅</div>
                    <h1>Reservation Confirmed!</h1>
                    <p className={styles.subtitle}>
                        Thank you for choosing Little Lemon. We're looking forward to serving you!
                    </p>
                </div>
            </section>

            <section className={styles.confirmationContent}>
                <div className="container">
                    <div className={styles.confirmationCard}>
                        <div className={styles.bookingId}>
                            <strong>Confirmation ID:</strong> {booking.id}
                        </div>

                        <div className={styles.detailsGrid}>
                            <div className={styles.detailSection}>
                                <h3>📅 Reservation Details</h3>
                                <div className={styles.detailRow}>
                                    <span className={styles.label}>Date:</span>
                                    <span className={styles.value}>{formatDate(booking.date)}</span>
                                </div>
                                <div className={styles.detailRow}>
                                    <span className={styles.label}>Time:</span>
                                    <span className={styles.value}>{booking.time}</span>
                                </div>
                                <div className={styles.detailRow}>
                                    <span className={styles.label}>Guests:</span>
                                    <span className={styles.value}>{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</span>
                                </div>
                                <div className={styles.detailRow}>
                                    <span className={styles.label}>Occasion:</span>
                                    <span className={styles.value}>{formatOccasion(booking.occasion)}</span>
                                </div>
                            </div>

                            <div className={styles.detailSection}>
                                <h3>👤 Contact Information</h3>
                                <div className={styles.detailRow}>
                                    <span className={styles.label}>Name:</span>
                                    <span className={styles.value}>{booking.firstName} {booking.lastName}</span>
                                </div>
                                <div className={styles.detailRow}>
                                    <span className={styles.label}>Email:</span>
                                    <span className={styles.value}>{booking.email}</span>
                                </div>
                                <div className={styles.detailRow}>
                                    <span className={styles.label}>Phone:</span>
                                    <span className={styles.value}>{booking.phone}</span>
                                </div>
                            </div>
                        </div>

                        {booking.specialRequests && (
                            <div className={styles.specialRequestsSection}>
                                <h3>📝 Special Requests</h3>
                                <p>{booking.specialRequests}</p>
                            </div>
                        )}

                        <div className={styles.infoBox}>
                            <h4>Important Information</h4>
                            <ul>
                                <li>A confirmation email has been sent to {booking.email}</li>
                                <li>Please arrive 10 minutes before your reservation time</li>
                                <li>If you need to cancel or modify your reservation, please contact us at (123) 456-7890</li>
                                <li>We hold reservations for 15 minutes past the reservation time</li>
                            </ul>
                        </div>

                        <div className={styles.actions}>
                            <Link to="/" className={styles.homeBtn}>
                                Back to Home
                            </Link>
                            <Link to="/booking" className={styles.newBookingBtn}>
                                Make Another Reservation
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ConfirmationPage
