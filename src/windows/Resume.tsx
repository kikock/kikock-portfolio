import { Suspense, lazy } from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControls } from "#components";
import { useTranslation } from "#i18n/index";
import { Download } from "lucide-react";

// pdf.js is a large dependency and most visitors never open the resume, so the
// viewer is split into its own chunk and fetched on first open.
const ResumeDocument = lazy(() => import("#windows/ResumeDocument"));

const Resume = () => {
  const { t } = useTranslation();

  return (
    <>
      <div id="window-header">
        <WindowControls target="resume" />
        <h2>{t("resume.title")}</h2>

        <a
          href="files/resume.pdf"
          download
          className="cursor-default"
          title={t("resume.download")}
        >
          <Download className="icon" />
        </a>
      </div>

      {/* Fallback matches the PDF's natural page size, so nothing reflows */}
      <Suspense fallback={<div className="resume-loading">{t("resume.loading")}</div>}>
        <ResumeDocument />
      </Suspense>
    </>
  );
};

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;
