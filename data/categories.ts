export async function fetchAllCategories(): Promise<unknown[]> {
  const response = await fetch(
    `https://api.coingecko.com/api/v3/coins/categories`,
    {
      headers: {
        'x-cg-demo-api-key': process.env
          .NEXT_PUBLIC_COINGECKO_API_KEY as string,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }

  const data = await response.json();

  return data;
}
