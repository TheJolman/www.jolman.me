import { useEffect, useState } from "preact/hooks";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Card from "../../components/Card";
import { fetchResume } from "../../resume";
import "./style.css";

export default function Resume() {
  const [markdown, setMarkdown] = useState<string>(
    import.meta.env.RESUME_SNAPSHOT,
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchResume().then(setMarkdown, () => setFailed(true));
  }, []);

  return (
    <div className="max-w-3xl mx-auto flex flex-col items-center my-8 gap-4">
      <div className="flex flex-col text-center gap-4">
        <h1 className="page-heading text-2xl font-bold text-primary">Résumé</h1>
        <a
          href="https://github.com/TheJolman/resume/raw/main/resume.pdf"
          className="btn btn-accent border-none"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open as PDF
        </a>
      </div>
      {markdown ? (
        <div className="resume-container w-full">
          <Card>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {markdown}
            </ReactMarkdown>
          </Card>
        </div>
      ) : (
        <p>
          {failed
            ? "Résumé text unavailable. Please open the PDF above."
            : "Fetching my most recent resume..."}
        </p>
      )}
    </div>
  );
}
