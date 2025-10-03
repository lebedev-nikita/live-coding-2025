import { useEffect, useState } from "react";
import { ApiResponse } from "shared";
import Logo from "./Logo";
import { useGlobalColor } from "./hooks/bg";
import { client } from "./api/trpc";
import { useQuery } from "@tanstack/react-query";

// const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3000";

const NAMES = ["Ivan", "Peter", "Nikita", "Maxim"];

function getRandomName() {
  const index = Math.floor(Math.random() * NAMES.length);
  return NAMES[index];
}

function App() {
  const [name, setName] = useState(getRandomName());
  const globalColor = useGlobalColor();
  const { color, setColor } = globalColor;

  const data2 = useQuery({
    queryKey: ["greeting", name],
    queryFn: () => client.hello.query({ name }),
  });

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-6 items-center justify-center min-h-screen">
      <Logo
        onClick={() => setColor(color == "blue" ? "green" : "blue")}
        className="absolute top-4 left-4"
      />
      <Logo onClick={() => setColor(color == "blue" ? "green" : "blue")} className=" " />
      <Logo
        onClick={() => setColor(color == "blue" ? "green" : "blue")}
        className="absolute bottom-4 left-4"
      />
      <h1 className="text-5xl font-black">bhvr</h1>
      <h2 className="text-2xl font-bold">Bun + Hono + Vite + React</h2>
      <p>A typesafe fullstack monorepo</p>
      <button
        onClick={() => setName(getRandomName())}
        className="border px-1 rounded-sm cursor-pointer"
      >
        Current name: {name}
      </button>

      <button onClick={() => globalColor.setColor(globalColor.color == "green" ? "blue" : "green")}>
        {globalColor.color}
      </button>
      {data2.data && (
        <pre className="bg-gray-100 p-4 rounded-md">
          <code>
            Message: {data2.data.message} <br />
            Success: {data2.data.success.toString()}
          </code>
        </pre>
      )}
    </div>
  );
}

export default App;
