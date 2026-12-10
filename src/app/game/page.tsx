import { getSessionUserId } from "@/src/lib/security";
import View from "../view";

export default async function GamePage() {
  const isAuthenticated = Boolean(await getSessionUserId());
  return <View screen="games" initiallyAuthenticated={isAuthenticated} />;
}
