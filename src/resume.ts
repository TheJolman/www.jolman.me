export async function fetchResume() {
  const response = await fetch(
    "https://raw.githubusercontent.com/TheJolman/resume/main/resume.md",
    { signal: AbortSignal.timeout(8000) },
  );
  if (!response.ok)
    throw new Error(`Résumé request returned ${response.status}`);
  const text = await response.text();
  if (!text.trim()) throw new Error("Empty résumé");
  return text;
}
