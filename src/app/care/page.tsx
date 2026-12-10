import { getSessionUserId } from "@/src/lib/security";
import View from "../view";

export default async function CarePage() {
  const isAuthenticated = Boolean(await getSessionUserId());
  return <View screen="care" initiallyAuthenticated={isAuthenticated} />;
}
