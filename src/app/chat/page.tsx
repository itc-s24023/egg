import { getSessionUserId } from "@/src/lib/security";
import View from "../view";

export default async function ChatPage() {
  const isAuthenticated = Boolean(await getSessionUserId());
  return <View screen="chat" initiallyAuthenticated={isAuthenticated} />;
}
