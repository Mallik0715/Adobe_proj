// import Image from 'next/image'

// export default function Sidebar() {
//   const patients = [
//     { name: 'Jessica Taylor', gender: 'Female', age: 28, img: '/jessica.png', active: true },
//     { name: 'Emily Williams', gender: 'Female', age: 18, img: '/icons/user1.png' },
//     { name: 'Ryan Johnson', gender: 'Male', age: 45, img: '/icons/user2.png' },
//   ]

//   return (
//     <aside className="bg-white rounded-2xl shadow-sm p-4 w-full lg:w-72">
//       <h2 className="text-lg font-semibold mb-4">Patients</h2>
//       <ul className="space-y-2 overflow-y-auto max-h-[80vh] pr-2">
//         {patients.map((p, i) => (
//           <li
//             key={i}
//             className={`flex items-center p-2 rounded-xl cursor-pointer ${
//               p.active ? 'bg-teal-100' : 'hover:bg-gray-100'
//             }`}
//           >
//             <Image src={p.img} alt={p.name} width={40} height={40} className="rounded-full" />
//             <div className="ml-3">
//               <p className="font-medium">{p.name}</p>
//               <p className="text-sm text-gray-500">
//                 {p.gender}, {p.age}
//               </p>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </aside>
//   )
// }






'use client'
import Image from 'next/image'

export default function Sidebar() {
  // Per test instructions: only display Jessica Taylor
  return (
    <aside className="bg-white rounded-2xl shadow-sm p-4 w-full lg:w-72">
      <h2 className="text-lg font-semibold mb-4">Patients</h2>
      <ul className="space-y-2">
        <li className="flex items-center p-2 rounded-xl bg-teal-100">
          <Image
            src="https://fedskillstest.ct.digital/4.png"
            alt="Jessica Taylor"
            width={40}
            height={40}
            className="rounded-full"
            unoptimized // Required for external image URLs
          />
          <div className="ml-3">
            <p className="font-medium">Jessica Taylor</p>
            <p className="text-sm text-gray-500">Female, 28</p>
          </div>
        </li>
      </ul>
    </aside>
  )
}