export default function ResetPasswordSuccessPage() {
  return (
    <main className="min-h-screen flex items-start justify-center pt-24 bg-white dark:bg-[#1e1e1e] text-[#cc6169]">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Parola a fost resetată</h1>
        <p>Puteți acum să vă autentificați cu parola nouă.</p>
        <a
          href="/login"
          className="inline-block mt-4 bg-[#cc6169] hover:bg-[#b2515b] text-white px-4 py-2 rounded"
        >
          Mergi la autentificare
        </a>
      </div>
    </main>
  )
}