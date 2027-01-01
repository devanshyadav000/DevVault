import { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import ResourceCard from './components/ResourceCard';
import ResourceForm from './components/ResourceForm';
import { resources as initialResources } from './data/resources';
import type { Resource } from './types/resource';

// oolala oolala....testing branch

function App() {

  const [resources, setResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem('resources');
    return saved ? JSON.parse(saved) : initialResources;
  });

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [showFavourites, setShowFavourites] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);

  // Save resources whenever they change
  useEffect(() => {
    localStorage.setItem('resources', JSON.stringify(resources));
  }, [resources]);

  // Add or update a resource
  function addResource(resource: Resource) {
    if (editingResource) {
      setResources(prev =>
        prev.map(r => r.id === resource.id ? resource : r)
      );
    } 
    else {
      setResources(prev => [...prev, resource]);
    }

    setShowForm(false);
    setEditingResource(null);
  }

  // Delete a resource
  function deleteResource(id: number) {
    setResources(prev => prev.filter(r => r.id !== id));
  }

  // Toggle favourite
  function toggleFavourite(id: number) {
    setResources(prev =>
      prev.map(r =>
        r.id === id ? { ...r, isFavourite: !r.isFavourite } : r
      )
    );
  }

  // Edit a resource
  function editResource(resource: Resource) {
    setEditingResource(resource);
    setShowForm(true);
  }

  // Open a fresh form
  function openForm() {
    setEditingResource(null);
    setShowForm(true);
  }

  // Get available categories
  const categories = [...new Set(resources.map(r => r.category))];

  // Filter resources
  const filteredResources = resources.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) &&
    (!category || r.category === category) &&
    (!showFavourites || r.isFavourite)
  );

  // Sort resources
  const sortedResources = [...filteredResources].sort((a, b) =>
    sortBy === 'recent'
      ? b.id - a.id
      : a.title.localeCompare(b.title)
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      <Navbar onAdd={openForm} />

      {showForm && (
        <ResourceForm
          key={editingResource?.id ?? 'new'}
          resource={editingResource ?? undefined}
          onSave={addResource}
        />
      )}

      <div className="px-8 pt-6">
        <SearchBar
          search={search}
          onSearch={setSearch} 
        />
      </div>

      <div className="flex gap-4 px-8 pt-4">

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="bg-zinc-900 p-3 rounded-lg"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="bg-zinc-900 p-3 rounded-lg"
        >
          <option value="recent">Recently Added</option>
          <option value="alphabetical">Alphabetical</option>
        </select>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showFavourites}
            onChange={e => setShowFavourites(e.target.checked)}
          />
          Favourites only
        </label>

      </div>

      <main className="p-8 grid grid-cols-2 gap-4">
        {sortedResources.map(resource => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            onDelete={deleteResource}
            onEdit={editResource}
            onFavourite={toggleFavourite}
          />
        ))}
      </main>

    </div>
  );
}

export default App;
