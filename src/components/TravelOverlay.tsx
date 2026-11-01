import { useOpening } from '../opening';
export function TravelOverlay() {
  const o = useOpening();
  return (
    <>
      {o.busy && <div className="travel-lock" aria-label="Transfer in progress" />}
      <div
        className={`story-fade ${o.fade ? 'black' : ''}`}
        style={{ transitionDuration: '1.4s' }}
        aria-hidden="true"
      />
      {o.tunnel && (
        <div className="transfer-text">
          TRANSFERRING<span>Loading destination · please wait</span>
        </div>
      )}
    </>
  );
}
