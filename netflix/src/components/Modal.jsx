export default function Modal({ message }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <p>{message}</p>
      </div>
    </div>
  );
}
