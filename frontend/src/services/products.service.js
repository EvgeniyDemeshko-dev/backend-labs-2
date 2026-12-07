const API_URL = '/node';

export async function fetchProducts(categoryId) {
    try {
        const query = categoryId ? '?filter.category_id=' + categoryId : '';
        const response = await fetch(`${API_URL}/products` + query);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}
