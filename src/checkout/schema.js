import { z } from 'zod'

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Delhi',
  'Karnataka',
  'Kerala',
  'Maharashtra',
  'Tamil Nadu',
  'Telangana',
  'West Bengal',
]

export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', detail: 'Pay using any UPI app' },
  { id: 'card', label: 'Credit / Debit Card', detail: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', detail: 'All major banks' },
  { id: 'cod', label: 'Cash on Delivery', detail: 'Pay when your order arrives' },
]

export const addressSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name').max(60, 'Name is too long'),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  pincode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
  line1: z.string().trim().min(5, 'Enter house number and street'),
  landmark: z.string().trim().max(80, 'Landmark is too long').optional().or(z.literal('')),
  city: z.string().trim().min(2, 'Enter your city'),
  state: z.enum(INDIAN_STATES, { error: 'Select your state' }),
})

export const paymentSchema = z.object({
  method: z.enum(PAYMENT_METHODS.map((m) => m.id), { error: 'Choose a payment method' }),
})
