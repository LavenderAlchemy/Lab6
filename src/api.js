export async function searchProduct(searchTerm) {
    const controller = new AbortController();

    setTimeout(() => controller.abort(), 2000);

    try {
        const apiUrl = `https://api.upcitemdb.com/prod/trial/search?s=${encodeURIComponent(searchTerm)}`;
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(apiUrl)}`;

        const response = await fetch(proxyUrl, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const proxyData = await response.json();
        const data = JSON.parse(proxyData.contents);

        console.log("UPC data:", data);

        return data.items?.[0] || null;
    }
    catch (error) {
        if (error.name === "AbortError") {
            console.warn("Product lookup timed out.");
        } else {
            console.error("SearchUPC error:", error);
        }

        return null;
    }
}