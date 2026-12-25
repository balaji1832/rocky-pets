import { permanentRedirect } from "next/navigation";
import { services } from "@/components/Services/services";

export default function PetGroomingPage() {
  permanentRedirect(services.servicing.href);
}
