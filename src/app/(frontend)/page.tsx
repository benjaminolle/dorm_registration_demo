import Image from "next/image";

export default function Home() {
  return (
    <section className="justify-center p-0 pb-0 min-h-dvh">

      <div className="lg:grid lg:grid-cols-[1.6fr_1fr] items-center text-center flex-1">
        <Image src="/schoolbuilding.webp" width={1920} height={1080} alt="school building" className="hidden md:block min-h-100px max-lg:max-h-100 object-cover h-full" />

        <div className="w-full grow items-center gap-y-[2rem] justify-center gap-x-[1rem] px-psm">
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
