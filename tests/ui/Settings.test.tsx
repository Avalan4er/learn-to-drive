import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { strings } from "../../src/strings";
import { Settings } from "../../src/ui/screens/Settings";

function renderSettings(onImport: (raw: string) => boolean, onReset = vi.fn()) {
  render(
    <Settings
      contentVersion="2026.11-seed1"
      onExport={vi.fn()}
      onImport={onImport}
      onReset={onReset}
    />,
  );
  return onReset;
}

function pickFile(content: string) {
  fireEvent.click(
    screen.getByRole("button", { name: strings.settings.import }),
  );
  const input = document.querySelector<HTMLInputElement>(
    `input[aria-label="${strings.settings.import}"]`,
  );
  if (input === null) throw new Error("the file input is missing");
  fireEvent.change(input, {
    target: { files: [new File([content], "progress.json")] },
  });
}

test("export hands the current progress to the app", () => {
  const onExport = vi.fn();
  render(
    <Settings
      contentVersion="2026.11-seed1"
      onExport={onExport}
      onImport={vi.fn()}
      onReset={vi.fn()}
    />,
  );
  fireEvent.click(
    screen.getByRole("button", { name: strings.settings.export }),
  );
  expect(onExport).toHaveBeenCalled();
});

test("an unreadable file changes nothing", async () => {
  renderSettings(() => false);
  pickFile("not json at all");
  await waitFor(() =>
    expect(screen.getByText(strings.settings.importFailed)).toBeInTheDocument(),
  );
});

test("a valid file reports success", async () => {
  renderSettings(() => true);
  pickFile('{"app":"learntodrive"}');
  await waitFor(() =>
    expect(screen.getByText(strings.settings.imported)).toBeInTheDocument(),
  );
});

test("reset needs two confirmations", () => {
  const onReset = renderSettings(() => true);
  fireEvent.click(screen.getByRole("button", { name: strings.settings.reset }));
  expect(screen.getByText(strings.settings.resetConfirm1)).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", { name: strings.settings.confirmContinue }),
  );
  expect(screen.getByText(strings.settings.resetConfirm2)).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", { name: strings.settings.cancel }),
  );
  expect(onReset).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("button", { name: strings.settings.reset }));
  fireEvent.click(
    screen.getByRole("button", { name: strings.settings.confirmContinue }),
  );
  fireEvent.click(screen.getByRole("button", { name: strings.settings.reset }));
  expect(onReset).toHaveBeenCalledTimes(1);
});
