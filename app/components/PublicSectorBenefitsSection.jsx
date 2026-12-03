"use client";

import Image from "next/image";
import { ShieldCheck, Leaf, Coins } from "lucide-react";

const benefits = [
  {
    number: "01",
    category: "INFRASTRUCTURE",
    title: "Smart Infrastructure Monitoring",
    description:
      "Monitor infrastructure, ensure safety, and track environmental changes in real time. Act faster, allocate resources wisely, and build a smarter, safer future with drone technology.",
    image: "/agriculture%20benefits/Drone%20first%20card.webp",
    imageAlt: "Public infrastructure drone inspection",
    takeaway: "REAL-TIME SAFETY & INFRASTRUCTURE",
    icon: ShieldCheck,
  },
  {
    number: "02",
    category: "GREEN TECH",
    title: "Green Tech Efficiency",
    description:
      "Reduce reliance on chemicals and embrace green tech solutions with real-time updates that help you work efficiently while protecting the environment and the communities you serve.",
    image: "/agriculture%20benefits/Second%20card%20image.webp",
    imageAlt: "Sustainable environmental drone monitoring",
    takeaway: "SMARTER, GREENER PUBLIC SOLUTIONS",
    icon: Leaf,
  },
  {
    number: "03",
    category: "EFFICIENCY",
    title: "Reduce Costs, Boost Efficiency",
    description:
      "Save taxpayer money on labor, fuel, and operational costs while improving efficiency. From infrastructure inspections to emergency response, drones help complete tasks faster and safer.",
    image: "/about-banner.webp",
    imageAlt: "Commercial drone flying over a landscape",
    takeaway: "SAVE TAXPAYER MONEY & TIME",
    icon: Coins,
  },
];

export default function PublicSectorBenefitsSection() {
  return (
    <section
      aria-labelledby="public-benefits-title"
      className="agriculture-benefits-section"
    >
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="public-benefits-title"
          className="agriculture-benefits-heading"
        >
          Benefits of Using Our Drone Services
        </h2>

        <div className="agriculture-benefits-grid">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <article
                key={benefit.number}
                className="agriculture-benefit-card"
                style={{ "--benefit-delay": `${index * 140}ms` }}
              >
                <span className="agriculture-benefit-number">
                  {benefit.number}
                </span>

                <div className="agriculture-benefit-copy">
                  <p className="agriculture-benefit-category">
                    {benefit.category}
                  </p>
                  <h3>{benefit.title}</h3>
                  <p className="agriculture-benefit-description">
                    {benefit.description}
                  </p>
                </div>

                <div className="agriculture-benefit-image">
                  <Image
                    src={benefit.image}
                    alt={benefit.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={
                      benefit.number === "03"
                        ? "object-cover object-[72%_center]"
                        : "object-cover"
                    }
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
