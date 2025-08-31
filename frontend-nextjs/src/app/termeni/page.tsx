export default function TermeniPage() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4 text-[#cc6169] dark:text-[#cc6169]">Termeni și condiții</h1>
      <p className="mb-4 text-gray-800 dark:text-gray-200">
        Utilizând această aplicație, sunteți de acord cu următorii termeni și condiții. Aplicația noastră permite
        verificarea adreselor de email în baza unor breșe de securitate publice, cu scop exclusiv informativ.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-800 dark:text-gray-200">
        <li>Nu colectăm parolele sau conținutul emailurilor tale.</li>
        <li>Datele tale nu sunt stocate permanent, ci doar verificate la cerere sau periodic, dacă ai activat monitorizarea.</li>
        <li>Nu garantăm completitudinea sau acuratețea rezultatelor — ele vin din surse externe precum Have I Been Pwned.</li>
        <li>Nu ne asumăm responsabilitatea pentru utilizarea datelor afișate în scopuri ilegale sau abuzive.</li>
      </ul>
      <p className="mt-6 text-gray-700 dark:text-gray-400 text-sm">
        Ultima actualizare: Mai 2025
      </p>
    </div>
  );
}
