import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Resource } from '../types/resource';

interface ResourceFormProps {
  onSave: (resource: Resource) => void;
  resource?: Resource;
}

function ResourceForm({ onSave, resource }: ResourceFormProps) {

  const [title, setTitle] = useState(resource?.title ?? '');
  const [description, setDescription] = useState(resource?.description ?? '');
  const [category, setCategory] = useState(resource?.category ?? '');
  const [url, setUrl] = useState(resource?.url ?? '');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newResource: Resource = {
      id: resource?.id ?? Date.now(),
      title,
      description,
      category,
      url
    };

    onSave(newResource);
  }

  const inputStyle = 'bg-zinc-800 p-3 rounded-lg w-full';

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-zinc-900 p-5 rounded-xl flex flex-col gap-4"
    >
      <h2 className="text-xl font-bold">
        {resource ? 'Edit Resource' : 'Add New Resource'}
      </h2>

      <input
        required
        className={inputStyle}
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        required
        className={inputStyle}
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <input
        required
        className={inputStyle}
        placeholder="Category"
        value={category}
        onChange={e => setCategory(e.target.value)}
      />

      <input
        required
        type="url"
        className={inputStyle}
        placeholder="URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />

      <button
        type="submit"
        className="bg-violet-600 p-3 rounded-lg"
      >
        Save Resource
      </button>
    </form>
  );
}

export default ResourceForm;
