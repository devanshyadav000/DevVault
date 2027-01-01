import type { Resource } from '../types/resource';

interface ResourceCardProps {
  resource: Resource;
  onDelete: (id: number) => void;
  onEdit: (resource: Resource) => void;
  onFavourite: (id: number) => void;
}

function ResourceCard({
  resource,
  onDelete,
  onEdit,
  onFavourite
}: ResourceCardProps) {

  const { id, title, description, category, url, isFavourite = false } = resource;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">

      <h2 className="text-xl font-bold">{title}</h2>

      <p className="text-zinc-400 mt-2">{description}</p>

      <p className="text-violet-400 mt-3">{category}</p>

      <div className="mt-4 flex items-center gap-3">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-violet-400"
        >
          Visit Resource
        </a>

        <button
          onClick={() => onEdit(resource)}
          className="bg-blue-600 px-3 py-1 rounded-lg"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(id)}
          className="bg-red-600 px-3 py-1 rounded-lg"
        >
          Delete
        </button>

        <button
          onClick={() => onFavourite(id)}
          aria-label={`Favourite ${title}`}
          aria-pressed={isFavourite}
          className="text-yellow-400 text-2xl"
        >
          {isFavourite ? '★' : '☆'}
        </button>
      </div>

    </div>
  );
}

export default ResourceCard;
