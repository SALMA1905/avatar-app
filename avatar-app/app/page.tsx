import AvatarChat from "./components/AvatarChat";


export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        LiveAvatar Chat
      </h1>

      <AvatarChat />
    </main>
  );
}