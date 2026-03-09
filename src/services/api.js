const BASE_URL = 'https://dummyjson.com';

export const fetchProducts = async ({ limit = 20, skip = 0, category = '', q = '' } = {}) => {
  let url = `${BASE_URL}/products`;
  
  if (q) {
    url = `${BASE_URL}/products/search?q=${q}`;
  } else if (category) {
    url = `${BASE_URL}/products/category/${category}`;
  }

  const params = new URLSearchParams();
  params.append('limit', limit);
  params.append('skip', skip);

  const queryString = params.toString();
  const finalUrl = `${url}${url.includes('?') ? '&' : '?'}${queryString}`;

  const response = await fetch(finalUrl);
  if (!response.ok) throw new Error('Failed to fetch products');
  return await response.json();
};

export const fetchAllCategories = async () => {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return await response.json();
};

export const fetchProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) throw new Error('Failed to fetch product');
  return await response.json();
};
