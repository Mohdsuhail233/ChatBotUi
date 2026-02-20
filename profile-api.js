const DEFAULT_PROFILE_ENDPOINT = 'http://localhost:8080/profile';

export async function fetchProfile(endpoint = DEFAULT_PROFILE_ENDPOINT) {
    const response = await fetch(endpoint, {
        headers: {
            Accept: 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error(`Profile request failed with status ${response.status}`);
    }

    return response.json();
}
