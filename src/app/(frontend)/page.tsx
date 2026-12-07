import Image from "next/image";

export default function Home() {
  return (
    <section className="justify-center p-0 pb-0 h-dvh">

      <div className="grid grid-cols-[1.6fr_1fr] items-center gap-y-[3rem] text-center max-sm:gap-y-[10rem] flex-1">
        <Image src="/schoolbuilding.webp" width={1920} height={1080} alt="school building" className="object-cover h-full" />

        <div className="w-full h-full items-center gap-y-[2rem] justify-center gap-x-[1rem] p-30">
          <h1 className="font-[300] text-(length:--heading-xl)">Welcome to the <br /><strong>Dorm Registration Portal</strong></h1>
          <div className="w-full items-center gap-y-[0.5rem]">
            <a className="secondary-btn btn max-w-[300px] w-full" href="/login">Log in</a>
            <a className="primary-btn btn max-w-[300px] w-full" href="/register">Register</a>
          </div>

        </div>
      </div>
    </section>

  );
}
