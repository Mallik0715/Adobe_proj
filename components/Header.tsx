import Image from 'next/image'

export default function Header() {
  const navItems = ['Overview', 'Patients', 'Schedule', 'Message', 'Transactions']
  return (
    <header className="bg-white rounded-2xl shadow-sm p-4 flex justify-between items-center">
      <div className="flex items-center space-x-8">
        <h1 className="text-2xl font-extrabold text-[#072635]">Tech.Care</h1>
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <span
              key={item}
              className={`text-sm font-semibold cursor-pointer ${
                item === 'Patients' ? 'text-teal-500' : 'text-gray-600 hover:text-teal-500'
              }`}
            >
              {item}
            </span>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-semibold text-sm">Dr. Jose Simmons</p>
          <p className="text-xs text-gray-500">General Practitioner</p>
        </div>
        <Image src="/doctor.png" alt="Doctor" width={40} height={40} className="rounded-full" />
      </div>
    </header>
  )
}
