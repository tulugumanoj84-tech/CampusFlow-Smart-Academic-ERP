
import api from './api';

// Convert role into backend-compatible format
const normalizeRole = (role) => {
    if (!role) {
        throw new Error('User role is required.');
    }

    return String(role).toLowerCase();
};

// Retrieve records from Spring Boot / MySQL
export async function getRecords(role, module) {
    const userRole = normalizeRole(role);

    const response = await api.get(
        `/${userRole}/${encodeURIComponent(module)}`
    );

    return response.data;
}

// Create or update records
export async function saveRecord(role, module, row) {
    const userRole = normalizeRole(role);
    const path = `/${userRole}/${encodeURIComponent(module)}`;

    if (row.id !== undefined && row.id !== null && row.id !== '') {
        const response = await api.put(
            `${path}/${encodeURIComponent(row.id)}`,
            row
        );

        return response.data;
    }

    const response = await api.post(path, row);

    return response.data;
}

// Delete records
export async function deleteRecord(role, module, id) {
    if (id === undefined || id === null || id === '') {
        throw new Error('Record ID is required.');
    }

    const userRole = normalizeRole(role);

    const response = await api.delete(
        `/${userRole}/${encodeURIComponent(module)}/${encodeURIComponent(id)}`
    );

    return response.data;
}

// Retrieve dashboard information
export async function getDashboard(role) {
    const userRole = normalizeRole(role);

    const response = await api.get(
        `/${userRole}/dashboard`
    );

    return response.data;
}
