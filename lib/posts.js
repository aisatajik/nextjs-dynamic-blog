const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export async function getPosts() {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Unable to fetch posts. Please try again later.");
  }

  return response.json();
}

export async function getPostById(id) {
  if (!/^[1-9]\d*$/.test(String(id))) {
    return null;
  }

  const response = await fetch(`${API_BASE_URL}/posts/${id}`, {
    next: { revalidate: 3600 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Unable to fetch this post. Please try again later.");
  }

  const post = await response.json();
  return post?.id ? post : null;
}
