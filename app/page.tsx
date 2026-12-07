import Invitation from "./components/Invitation";
import { invitation as inv } from "./data";

export default function Page() {
  return (
    <>
      <h1 className="sr-only">{`Wedding invitation of ${inv.bride} and ${inv.groom}`}</h1>
      <Invitation />
    </>
  );
}
