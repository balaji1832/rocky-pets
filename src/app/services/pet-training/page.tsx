import TrainingPage from "@/components/Services/PetTraining/TrainingPage";
import ServiceStructuredData from "@/components/Services/Shared/ServiceStructuredData";
import { serviceMetadata } from "@/components/Services/Shared/serviceMetadata";
import { services } from "@/components/Services/services";

const service = services.training;

export const metadata = serviceMetadata(
  service,
  "Dog Training in Chennai",
  "Explore dog training enquiries at Rocky in Chennai. Start with everyday skills, your dog’s experience and the goals you want to work on.",
);

export default function PetTrainingRoute() {
  return (
    <>
      <ServiceStructuredData service={service} />
      <TrainingPage />
    </>
  );
}
