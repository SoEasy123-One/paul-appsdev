import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="max-w-md">
          <h1 className="text-4xl font-bold mb-4">About Me</h1>
          <p className="text-gray-600 leading-relaxed">
            Hi, I'm Paul! I'm passionate about dancing, basketball, and staying active.
            When I'm not on the court or practicing new moves, I enjoy exploring new hobbies
            and connecting with people who share the same energy for life.
          </p>
        </section>

        <div>
          <img
            src="/pj.jpg"
            alt="Paul John Olila"
            className="w-80 h-80 sm:w-96 sm:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>
      </main>
      <Footer />
    </>
  )
}