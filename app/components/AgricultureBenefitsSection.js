import Image from "next/image";
import { Wheat, Sprout, Fuel } from "lucide-react";

const benefits = [
  {
    number: "01",
    category: "GROW",
    title: "Increased Crop Yield and Efficiency",
    description:
      "Use drone technology to keep an eye on your fields and get smart insights. Spot issues early, water and fertilize only where needed, and get better harvests without extra effort.",
    image: "/agriculture%20benefits/Drone%20first%20card.webp",
    imageAlt: "Agricultural drone ready for field work",
    takeaway: "BETTER HARVESTS WITH LESS EFFORT",
    icon: Wheat,
  },
  {
    number: "02",
    category: "INSIGHTS",
    title: "Eco-Friendly & Smart Insights",
    description:
      "Cut down on chemicals and make your operations more eco-friendly with real-time updates that help you work smarter and protect the planet.",
    image: "/agriculture%20benefits/Second%20card%20image.webp",
    imageAlt: "Farmers reviewing drone field insights",
    takeaway: "SMARTER, MORE SUSTAINABLE FARMING",
    icon: Sprout,
  },
  {
    number: "03",
    category: "EFFICIENCY",
    title: "Reduced Operational Costs",
    description:
      "Save money on labor, fuel, and other expenses by using smart drone technology to handle tasks quickly and efficiently—letting you get more done with less effort.",
    image: "/about-banner.webp",
    imageAlt: "Commercial drone flying over a landscape",
    takeaway: "LESS TIME, LABOUR AND FUEL",
    icon: Fuel,
  },
];

export default function AgricultureBenefitsSection() {
  return (
    <section
      aria-labelledby="agriculture-benefits-title"
      className="agriculture-benefits-section"
    >
      <div className="mx-auto max-w-[1180px]">
        <h2
          id="agriculture-benefits-title"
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
