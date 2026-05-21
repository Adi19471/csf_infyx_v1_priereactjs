export function YardSlotCard({ slot }) {
  return <article className="panel"><h3>{slot?.bay}</h3><p>{slot?.status}</p></article>
}
