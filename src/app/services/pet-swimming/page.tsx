import SwimmingPage from "@/components/Services/PetSwimming/SwimmingPage";
import ServiceStructuredData from "@/components/Services/Shared/ServiceStructuredData";
import { serviceMetadata } from "@/components/Services/Shared/serviceMetadata";
import { services } from "@/components/Services/services";

const service = services.swimming;

export const metadata = serviceMetadata(
  service,
  "Dog Swimming in Chennai",
  "Enquire about recreational dog swimming in Chennai. Tell Rocky about your dog’s water experience and ask about suitability and availability.",
);

export default function PetSwimmingRoute() {
  return (
    <>
      <ServiceStructuredData service={service} />
      <SwimmingPage />
    </>
  );
}
