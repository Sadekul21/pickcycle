import Image from "next/image";
import Logo from "@/components/shared/Logo";

type Props = {
  title: string;
  text: string;
  image: string;
  children: React.ReactNode;
};

export default function AuthShell({ title, text, image, children }: Props) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-5 pt-4 pb-12 md:px-16 md:pt-7">
        <Logo dark />
        <main className="m-auto w-full max-w-[470px] pt-9">
          <h1 className="text-[42px]">{title}</h1>
          <p className="mt-2 mb-7 text-muted">{text}</p>
          {children}
        </main>
      </div>

      <div className="relative hidden lg:block">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
