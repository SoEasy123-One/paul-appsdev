import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex flex-col items-center justify-center">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-center p-4">
          <Card
            title="Paul John Olila"
            description="BSIT-3B"
            buttonLabel="Click Me"
            buttonVariant="primary"
            imgSrc="/public/pj.jpg"
            imgAlt="Description for image 1"
          />
        </section>
      </main>
      <Footer />
    </>
  );
}