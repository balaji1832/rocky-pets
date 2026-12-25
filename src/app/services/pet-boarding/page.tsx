import BoardingPage from "@/components/Services/PetBoarding/BoardingPage";
import ServiceStructuredData from "@/components/Services/Shared/ServiceStructuredData";
import { serviceMetadata } from "@/components/Services/Shared/serviceMetadata";
import { services } from "@/components/Services/services";

const service = services.boarding;

export const metadata = serviceMetadata(
  service,
  "Dog Boarding in Chennai",
  "Plan a comfortable stay at Rocky in Chennai. Share your dog’s routine and preferred dates to enquire about boarding availability.",
);

export default function PetBoardingRoute() {
  return (
    <>
      <ServiceStructuredData service={service} />
      <BoardingPage />
    </>
  );
}
