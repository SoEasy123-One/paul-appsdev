import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold mb-4">Contact Me</h1>
          <p className="text-gray-600 leading-relaxed mb-8 max-w-md">
            Got a question or just want to say hi? Feel free to reach out —
            I'd love to hear from you.
          </p>

          <div className="space-y-2 text-gray-700">
            <p>
              <span className="font-semibold">Email:</span>{" "}
              <a href="mailto:pauljohnolila@gmail.com" className="text-blue-600 hover:underline">
                pauljohnolila@gmail.com
              </a>
            </p>
            <p>
              <span className="font-semibold">Instagram:</span>{" "}
              <a href="https://instagram.com/wonderpaulll" className="text-blue-600 hover:underline">
                @wonderpaulll
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}