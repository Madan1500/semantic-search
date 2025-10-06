export default function RepoCard({ title }) {
  return (
    <div className="border rounded p-3 shadow-sm hover:shadow-md">
      <h3 className="font-semibold">{title}</h3>
    </div>
  );
}
