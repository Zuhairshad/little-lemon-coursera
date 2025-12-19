import * as yup from 'yup'

// Validation schema for booking form
export const bookingSchema = yup.object().shape({
    date: yup
        .date()
        .min(new Date(), 'Please select a future date')
        .required('Date is required')
        .typeError('Please enter a valid date'),

    time: yup
        .string()
        .required('Time is required')
        .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please select a valid time'),

    guests: yup
        .number()
        .min(1, 'Minimum 1 guest')
        .max(10, 'Maximum 10 guests')
        .required('Number of guests is required')
        .typeError('Please enter a valid number'),

    occasion: yup
        .string()
        .required('Please select an occasion')
        .oneOf(
            ['birthday', 'anniversary', 'business', 'date', 'other'],
            'Please select a valid occasion'
        ),

    firstName: yup
        .string()
        .min(2, 'First name must be at least 2 characters')
        .max(50, 'First name must be less than 50 characters')
        .required('First name is required')
        .matches(/^[a-zA-Z\s-']+$/, 'Please enter a valid name'),

    lastName: yup
        .string()
        .min(2, 'Last name must be at least 2 characters')
        .max(50, 'Last name must be less than 50 characters')
        .required('Last name is required')
        .matches(/^[a-zA-Z\s-']+$/, 'Please enter a valid name'),

    email: yup
        .string()
        .email('Please enter a valid email address')
        .required('Email is required'),

    phone: yup
        .string()
        .required('Phone number is required')
        .matches(
            /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
            'Please enter a valid phone number'
        ),

    specialRequests: yup
        .string()
        .max(500, 'Special requests must be less than 500 characters')
        .optional()
})

// Helper function to format date for input
export const formatDateForInput = (date) => {
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

// Helper function to get today's date in YYYY-MM-DD format
export const getTodayDate = () => {
    return formatDateForInput(new Date())
}

// Helper function to format occasion for display
export const formatOccasion = (occasion) => {
    const occasions = {
        birthday: 'Birthday',
        anniversary: 'Anniversary',
        business: 'Business Meeting',
        date: 'Date Night',
        other: 'Other'
    }
    return occasions[occasion] || occasion
}
