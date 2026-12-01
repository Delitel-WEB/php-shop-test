const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL;


export async function apiFetch(url, options = {}) {
    const baseUrl = useInternal ? API_URL : PUBLIC_API_URL;

    const response = await fetch(
        `${baseUrl}${url}`,
        {
            ...options,
            credentials: "include"
        },
    );

    return {
        status: response.status,
        data: await response.json()
    };
}