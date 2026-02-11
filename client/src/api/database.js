const apiBaseUrl = "http://localhost:3000/api";

export async function upload(files) {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", file);
  });

  const uploadResponse = await fetch(apiBaseUrl + `/upload`, {
    method: "POST",
    body: formData,
  });

  if (!uploadResponse.ok) {
    throw new Error("Upload failed");
  }

  return await uploadResponse.json();
}

export async function saveWorker({ formData }) {
  const response = await fetch(`${apiBaseUrl}/worker`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    throw new Error("Submission failed");
  }

  return await response.json();
}

export async function fetchWorkers() {
  const response = await fetch(`${apiBaseUrl}/workers`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Fetching workers failed");
  }

  return await response.json();
}

export async function fetchWorkerByUUID(uuid) {
  const response = await fetch(`${apiBaseUrl}/worker/${uuid}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Fetching worker failed");
  }

  return await response.json();
}

export async function login({ email, password }) {
  const response = await fetch(`${apiBaseUrl}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return await response.json();
}
