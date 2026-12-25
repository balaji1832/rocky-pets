import ServicingPage from "@/components/Services/PetServicing/ServicingPage";
import ServiceStructuredData from "@/components/Services/Shared/ServiceStructuredData";
import { serviceMetadata } from "@/components/Services/Shared/serviceMetadata";
import { services } from "@/components/Services/services";

const service = services.servicing;

export const metadata = serviceMetadata(
  service,
  "Pet Grooming & Servicing in Chennai",
  "Enquire about gentle dog grooming and personal care in Chennai. Discuss your dog’s coat, comfort and preferred appointment date with Rocky.",
);

export default function PetServicingRoute() {
  return (
    <>
      <ServiceStructuredData service={service} />
      <ServicingPage />
    </>
  );
}
