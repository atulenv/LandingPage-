"use client"

import Image from "next/image"

interface Award {
  id: number
  name: string
  logo: string
  year: string
}

const awards: Award[] = [
  {
    id: 1,
    name: "Cannes Lions",
    logo: "/images/award-1.png",
    year: "2022",
  },
  {
    id: 2,
    name: "Webby Awards",
    logo: "/images/award-2.png",
    year: "2023",
  },
  {
    id: 3,
    name: "Clio Awards",
    logo: "/images/award-3.png",
    year: "2021",
  },
  {
    id: 4,
    name: "D&AD Awards",
    logo: "/images/award-4.png",
    year: "2022",
  },
  {
    id: 5,
    name: "One Show",
    logo: "/images/award-5.png",
    year: "2023",
  },
  {
    id: 6,
    name: "AICP Awards",
    logo: "/images/award-6.png",
    year: "2022",
  },
  {
    id: 7,
    name: "Telly Awards",
    logo: "/images/award-7.png",
    year: "2023",
  },
  {
    id: 8,
    name: "ADC Awards",
    logo: "/images/award-8.png",
    year: "2021",
  },
]

export default function AwardsMarquee() {
  return (
    <div className="relative overflow-hidden py-6 bg-neutral-900/50">
      <div className="flex space-x-16 animate-marquee">
        {[...awards, ...awards].map((award, index) => (
          <div key={`${award.id}-${index}`} className="flex flex-col items-center">
            <div className="relative h-16 w-32">
              <Image src={award.logo || "/placeholder.svg"} alt={award.name} fill className="object-contain" />
            </div>
            <p className="text-sm text-gray-400 mt-2">
              {award.name} {award.year}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
