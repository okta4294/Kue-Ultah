import Image from "next/image";
import BirthdayCake from "../components/BirthdayCake";

export default function Home() {
  return (
      <main className="flex w-full flex-col items-center justify-center px-4 py-12 sm:px-8 md:px-16">
        <BirthdayCake />
      </main>
  );
}
