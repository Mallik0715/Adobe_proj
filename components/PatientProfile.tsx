// import Image from 'next/image'

// export default function PatientProfile({ patient }: { patient: any }) {
//   const { name, date_of_birth, gender, contact_info, emergency_contact, insurance_type } = patient

//   return (
//     <div className="card flex flex-col items-center text-center">
//       <Image src="/jessica.png" alt={name} width={120} height={120} className="rounded-full mb-3" />
//       <h2 className="text-xl font-bold mb-2">{name}</h2>
//       <div className="space-y-2 text-sm text-gray-600">
//         <p><strong>Date Of Birth:</strong> {date_of_birth}</p>
//         <p><strong>Gender:</strong> {gender}</p>
//         <p><strong>Contact Info:</strong> {contact_info.phone}</p>
//         <p><strong>Emergency Contact:</strong> {emergency_contact}</p>
//         <p><strong>Insurance Provider:</strong> {insurance_type}</p>
//       </div>
//       <button className="mt-5 bg-teal-500 text-white px-4 py-2 rounded-full font-medium hover:bg-teal-600 transition">
//         Show All Information
//       </button>
//     </div>
//   )
// }



'use client'
import Image from 'next/image'

export default function PatientProfile({ patient }: { patient: any }) {
  const {
    name,
    date_of_birth,
    gender,
    phone_number,        // ✅ from API
    emergency_contact,   // ✅ from API
    insurance_type,      // ✅ from API
    profile_picture      // ✅ from API
  } = patient

  return (
    <div className="bg-white p-6 rounded-lg shadow flex flex-col items-center text-center">
      <Image
        src={profile_picture || '/images/default-profile.png'}
        alt={name}
        width={120}
        height={120}
        className="rounded-full mb-3"
        unoptimized // required for external URLs
      />
      <h2 className="text-xl font-bold mb-2">{name}</h2>
      <div className="space-y-2 text-sm text-gray-600">
        <p><strong>Date Of Birth:</strong> {date_of_birth || 'N/A'}</p>
        <p><strong>Gender:</strong> {gender || 'N/A'}</p>
        <p><strong>Contact Info:</strong> {phone_number || 'N/A'}</p>
        <p><strong>Emergency Contact:</strong> {emergency_contact || 'N/A'}</p>
        <p><strong>Insurance Provider:</strong> {insurance_type || 'N/A'}</p>
      </div>
      <button className="mt-5 bg-teal-500 text-white px-4 py-2 rounded-full font-medium hover:bg-teal-600 transition">
        Show All Information
      </button>
    </div>
  )
}