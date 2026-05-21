export function VehicleStatusCard({ vehicle }) {
  return <article className="panel"><h3>{vehicle?.vehicleNo}</h3><p>{vehicle?.status}</p></article>
}
