
import RSVPForm from "./RSVPForm";

export default function GiftConfirmation() {
  return (
    <section id="confirmation"className="gift-confirmation-section">

      <div className="gift-introduction">
        <p>
          Sabay-sabay nating ipagdiwang ang pag-ibig at bagong simula.
        </p>
        <p>Maraming salamat po!</p>
      </div>

      <div className="gift-confirmation-grid">

        <div className="gift-column">
          <h2>Regalo</h2>

          <p>
            Sapat na sa amin na naririyan kayo upang makasama
            sa isa sa pinakamahahalagang kabanata sa aming buhay.
            Ngunit kung nais ninyong magbahagi ng munting handog,
            mas mainam sa amin ang tulong pinansyal upang
            magsilbing gabay sa aming pagsisimula.
          </p>

          <img
            src="/Qr.jpg"
            alt="InstaPay QR Code"
            className="gift-qr"
          />
        </div>

        <div className="confirmation-column">
          <h2>Kumpirmasyon</h2>

          <p>
            Naglaan kami ng mga upuan para sa inyo.
            Pakikumpirma ang inyong pagdalo hanggang
            ika-3 ng Enero, 2027.
          </p>

          <RSVPForm />
        </div>

      </div>

      <div className="gift-bottom-border"></div>

    </section>
  );
}
