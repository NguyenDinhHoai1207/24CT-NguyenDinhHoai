const API_ITEMS = '/api/items';
const API_LAYOUTS = '/api/layouts';

// Item CRUD APIs
export const fetchItems = async () => {
  try {
    const res = await fetch(API_ITEMS);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Fetch items error:', err);
    throw err;
  }
};

export const createItem = async (itemData) => {
  try {
    const res = await fetch(API_ITEMS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData)
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Create item error:', err);
    throw err;
  }
};

export const updateItem = async (id, itemData) => {
  try {
    const res = await fetch(`${API_ITEMS}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData)
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Update item error:', err);
    throw err;
  }
};

export const deleteItem = async (id) => {
  try {
    const res = await fetch(`${API_ITEMS}/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Delete item error:', err);
    throw err;
  }
};

export const resetItemsToDefault = async () => {
  try {
    const res = await fetch(`${API_ITEMS}/reset`, {
      method: 'POST'
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Reset items error:', err);
    throw err;
  }
};

export const checkHealth = async () => {
  try {
    const res = await fetch(`${API_LAYOUTS}/health`);
    if (!res.ok) return { status: 'offline', database: 'unknown' };
    return await res.json();
  } catch {
    return { status: 'offline', database: 'fallback (Local JSON)' };
  }
};