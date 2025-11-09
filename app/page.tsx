import Link from "next/link";

const page = async () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <Link href="/persona" className="hover:underline">
        PERSONA
      </Link>

      <Link href="/share/123" className="hover:underline">
        SHARED PAGE
      </Link>
    </div>
  );
};

export default page;
