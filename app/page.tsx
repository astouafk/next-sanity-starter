import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col items-center justify-center px-4">
        <div className="text-center space-y-6">
          <h1 className="text-6xl font-bold text-foreground">
            Next.js Starter
          </h1>
          <p className="text-xl text-muted-foreground max-w-md">
            A clean Next.js template ready for your next project
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <a
              href="/about"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Get Started
            </a>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Documentation
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}