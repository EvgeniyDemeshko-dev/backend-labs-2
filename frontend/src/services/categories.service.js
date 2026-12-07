const API_URL = '/node';

export async function fetchCategories() {
    try {
        const response = await fetch(`${API_URL}/categories`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching:', error);
        return [];
    }
}
