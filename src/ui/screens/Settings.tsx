import { type ChangeEvent, useRef, useState } from "react";
import { strings } from "../../strings";

export function Settings({
  contentVersion,
  onExport,
  onImport,
  onReset,
}: {
  contentVersion: string;
  onExport: () => void;
  /** Returns true when the parsed progress was applied. */
  onImport: (raw: string) => boolean;
  onReset: () => void;
}) {
  const [importStatus, setImportStatus] = useState<"ok" | "failed" | null>(
    null,
  );
  const [confirmStep, setConfirmStep] = useState(0);

  const fileInput = useRef<HTMLInputElement>(null);

  async function readFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file === undefined) return;
    setImportStatus(onImport(await file.text()) ? "ok" : "failed");
  }

  return (
    <section className="settings">
      <h2>{strings.settings.progressTitle}</h2>
      <div className="row">
        <button type="button" onClick={onExport}>
          {strings.settings.export}
        </button>
        {/* The native picker renders its own English label, so it is hidden
            behind a real button that opens it. */}
        <button type="button" onClick={() => fileInput.current?.click()}>
          {strings.settings.import}
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          aria-label={strings.settings.import}
          className="hidden-file"
          hidden
          onChange={readFile}
        />
      </div>
      {importStatus === "ok" && (
        <p role="status" className="correct">
          {strings.settings.imported}
        </p>
      )}
      {importStatus === "failed" && (
        <p role="status" className="wrong">
          {strings.settings.importFailed}
        </p>
      )}

      <h2>{strings.settings.resetTitle}</h2>
      {confirmStep === 0 && (
        <button
          type="button"
          className="danger"
          onClick={() => setConfirmStep(1)}
        >
          {strings.settings.reset}
        </button>
      )}
      {confirmStep === 1 && (
        <div className="confirm">
          <p>{strings.settings.resetConfirm1}</p>
          <button type="button" onClick={() => setConfirmStep(2)}>
            {strings.settings.confirmContinue}
          </button>
          <button type="button" onClick={() => setConfirmStep(0)}>
            {strings.settings.cancel}
          </button>
        </div>
      )}
      {confirmStep === 2 && (
        <div className="confirm">
          <p>{strings.settings.resetConfirm2}</p>
          <button
            type="button"
            className="danger"
            onClick={() => {
              setConfirmStep(0);
              onReset();
            }}
          >
            {strings.settings.reset}
          </button>
          <button type="button" onClick={() => setConfirmStep(0)}>
            {strings.settings.cancel}
          </button>
        </div>
      )}

      <h2>{strings.settings.aboutTitle}</h2>
      <p>{strings.settings.aboutLine}</p>
      <p className="measured instrument">
        {strings.settings.version(contentVersion)}
      </p>
    </section>
  );
}
