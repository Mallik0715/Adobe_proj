import Image from 'next/image'

export default function InfoCard({ title, value, status, icon }: any) {
  return (
    <div className="card flex flex-col justify-between text-center">
      <div className="flex justify-center mb-3">
        <Image src={icon} alt={title} width={32} height={32} />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-2xl font-bold text-[#072635]">{value}</p>
      <p className="text-sm text-gray-500">{status}</p>
    </div>
  )
}
