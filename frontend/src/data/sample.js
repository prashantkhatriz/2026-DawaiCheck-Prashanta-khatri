// Sample data only. Replace with calls to the Django API when it is ready.
export const sampleMedicine = {
  name: 'Paracetamol 500 mg',
  maker: 'Sample Pharma Ltd',
  batch: 'B2406A',
  expiry: '08/2027',
}

export const recalledBatches = ['R1001']

export const startingDoses = [
  { id: 1, name: 'Paracetamol 500 mg', time: '08:00', amount: '1 tablet', status: 'Taken' },
  { id: 2, name: 'Amoxicillin 250 mg', time: '14:00', amount: '1 capsule', status: 'Due' },
  { id: 3, name: 'Vitamin D', time: '21:00', amount: '1 capsule', status: 'Upcoming' },
]

export function checkMedicine({ name, batch }) {
  if (recalledBatches.includes(batch.trim().toUpperCase())) return 'recall'
  if (name.trim().toLowerCase().startsWith('paracetamol')) return 'found'
  return 'missing'
}
