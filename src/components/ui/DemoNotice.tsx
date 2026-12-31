import { Info } from "lucide-react";
export function DemoNotice({ payment = false }: { payment?: boolean }) {
  return (
    <div className="demo-notice">
      <Info size={18} aria-hidden="true" />
      <div>
        <strong>Design preview · demo mode</strong>
        <p>
          {payment
            ? "Payment processing is unavailable. No payment details are requested or collected."
            : "Please use sample details only. This form checks fields on this page; nothing is sent or saved by this website."}
        </p>
      </div>
    </div>
  );
}
