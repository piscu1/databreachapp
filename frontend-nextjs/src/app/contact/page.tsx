export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4 text-[#cc6169] dark:text-[#cc6169]">Contact</h1>
      <p className="mb-4 text-gray-800 dark:text-gray-200">
        Dacă ai întrebări, sugestii sau ai descoperit o problemă, nu ezita să ne contactezi:
      </p>
      <ul className="space-y-2 text-gray-800 dark:text-gray-200">
        <li><strong>Email:</strong> databreachapp@gmail.com</li>
        <li><strong>Telefon:</strong> +40 123 456 789 (L-V, 10:00 - 16:00)</li>
        <li><strong>GitHub:</strong> <a href="https://github.com/piscu1/databreachapp" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">github.com/databreachapp</a></li>
      </ul>
      <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
        Vom răspunde în cel mai scurt timp posibil.
      </p>
    </div>
  );
}
