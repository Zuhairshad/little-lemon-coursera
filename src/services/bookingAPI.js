// Mock API for booking service
// In a real application, this would make actual API calls

const AVAILABLE_TIMES = [
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00'
]

// Simulate storing bookings (in real app, this would be a backend database)
let bookings = []

/**
 * Fetches available time slots for a given date
 * @param {string} date - The selected date in YYYY-MM-DD format
 * @returns {Promise<string[]>} - Array of available time slots
 */
export const fetchAvailableTimes = async (date) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))

    // Get bookings for this date
    const dateBookings = bookings.filter(b => b.date === date)

    // Filter out already booked times
    const availableTimes = AVAILABLE_TIMES.filter(
        time => !dateBookings.some(b => b.time === time)
    )

    return availableTimes
}

/**
 * Submits a new booking
 * @param {Object} bookingData - The booking information
 * @returns {Promise<Object>} - The created booking with ID
 */
export const submitBooking = async (bookingData) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Generate unique ID
    const booking = {
        id: `BK${Date.now()}`,
        ...bookingData,
        createdAt: new Date().toISOString()
    }

    // Store booking
    bookings.push(booking)

    // Simulate success response
    return {
        success: true,
        booking
    }
}

/**
 * Retrieves a booking by ID
 * @param {string} id - The booking ID
 * @returns {Promise<Object|null>} - The booking or null if not found
 */
export const getBookingById = async (id) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))

    const booking = bookings.find(b => b.id === id)
    return booking || null
}

/**
 * Initialize available times (used as a utility function)
 * @param {string} date - The date to initialize times for
 * @returns {string[]} - Array of time slots
 */
export const initializeTimes = (date) => {
    return AVAILABLE_TIMES
}

/**
 * Updates available times based on selected date
 * @param {string} date - The selected date
 * @returns {Promise<string[]>} - Updated array of available times
 */
export const updateTimes = async (date) => {
    return await fetchAvailableTimes(date)
}
