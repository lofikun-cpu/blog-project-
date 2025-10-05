export const getPosts = async (queryParams) => {
  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:3001/api/v1";
  const res = await fetch(
    `${backendUrl}/posts?` + new URLSearchParams(queryParams)
  );
  return await res.json();
};
