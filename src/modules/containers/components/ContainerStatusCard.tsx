export function ContainerStatusCard({ container }) {
  return <article className="panel"><h3>{container?.containerNo}</h3><p>{container?.status}</p></article>
}
