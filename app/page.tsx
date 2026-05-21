export default function HomePage() {

  return (

    <main className="min-h-screen flex items-center justify-center">

      <div className="text-center">

        <h1 className="text-7xl font-black gold-text">
          GTBIT ADMIN
        </h1>

        <p className="mt-5 text-gray-400 text-xl">
          GTBIT Bus Service Admin Panel
        </p>

        <a
          href="/login"
          className="gold-btn inline-block mt-10 px-8 py-4 rounded-2xl font-black"
        >
          Open Admin Login
        </a>

      </div>

    </main>
  );
}