import BookingForm from '../components/booking/BookingForm'
import styles from './BookingPage.module.css'

function BookingPage() {
    return (
        <div className={styles.bookingPage}>
            <section className={styles.bookingHeader}>
                <div className="container">
                    <h1>Reserve a Table</h1>
                    <p className={styles.subtitle}>
                        Book your table at Little Lemon and enjoy an unforgettable Mediterranean dining experience.
                    </p>
                </div>
            </section>

            <section className={styles.bookingContent}>
                <div className="container">
                    <BookingForm />
                </div>
            </section>
        </div>
    )
}

export default BookingPage
