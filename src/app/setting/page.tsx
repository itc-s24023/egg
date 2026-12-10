import { getSessionUserId } from "@/src/lib/security";
import View from "../view";

export default async function SettingPage() {
  const isAuthenticated = Boolean(await getSessionUserId());
  return <View screen="settings" initiallyAuthenticated={isAuthenticated} />;
}
