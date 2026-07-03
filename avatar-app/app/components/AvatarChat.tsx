"use client";

import { useRef, useState } from "react";
import { LiveAvatarSession } from "@heygen/liveavatar-web-sdk";

export default function AvatarChat() {
  const [session, setSession] = useState<LiveAvatarSession | null>(null);
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");

  const videoRef = useRef<HTMLVideoElement>(null);

  const startAvatar = async () => {
  try {
    const res = await fetch("/api/session-token", {
      method: "POST",
    });

    const data = await res.json();

    const token = data.session_token;

    if (!token) {
      console.error("No session token", data);
      return;
    }

    const avatar = new LiveAvatarSession(token, {
      voiceChat: true,
    });

    avatar.on("session.stream_ready", () => {
      if (videoRef.current) {
        avatar.attach(videoRef.current);
      }
    });

    await avatar.start();

    setSession(avatar);

  } catch (err) {
    console.error(err);
  }
};

  const sendMessage = async () => {
    if (!message) return;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: message }),
      });

      const data = await res.json();

      console.log("ANSWER:", data);

      setAnswer(data.answer);

      if (session) {
        session.message(data.answer);
      }

      setMessage("");
    } catch (err) {
      console.error(err);
    }
  };

  const stopAvatar = async () => {
    try {
      if (session) {
        await session.stop();
        setSession(null);
        console.log("Avatar Stopped");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">

      <h1 className="text-3xl font-bold text-center">
        LiveAvatar Knowledge Base Chat
      </h1>

      <div className="flex gap-3 justify-center">
        <button
          onClick={startAvatar}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Start Avatar
        </button>

        <button
          onClick={stopAvatar}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Stop Avatar
        </button>
      </div>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full rounded-lg border"
      />

      <div className="flex gap-2">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask a question..."
          className="border p-2 flex-1 rounded"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>

      {answer && (
        <p className="mt-4 text-gray-700">
          🤖 {answer}
        </p>
      )}

    </div>
  );
}