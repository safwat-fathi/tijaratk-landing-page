export type FormAlertState = {
  tone: "success" | "danger";
  title: string;
  text: string;
};

export function FormAlert({
  id,
  alert,
}: Readonly<{
  id: string;
  alert: FormAlertState | null;
}>) {
  if (!alert) return null;

  return (
    <div id={id} className="mt-4">
      <div
        className={`by-alert by-alert--${alert.tone}`}
        role={alert.tone === "danger" ? "alert" : "status"}
      >
        <div className="by-alert__body">
          <span className="by-alert__title">{alert.title}</span>
          {alert.text}
        </div>
      </div>
    </div>
  );
}
