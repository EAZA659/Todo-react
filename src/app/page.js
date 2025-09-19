import Image from "next/image";
import { Todo } from "../components/Todo";

export default function Home() {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      <Todo />
    </div>
  );
}
