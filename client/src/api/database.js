const apiBaseUrl = "http://localhost:3000";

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
// export async function validateToken(userToken) {
//   const tableId = 10;

//   const response = await fetch(
//     `${apiBaseUrl}/database/rows/table/${tableId}/?user_field_names=true`,
//     {
//       headers: {
//         Authorization: `Token ${token}`,
//       },
//     }
//   );

//   console.log({ response });
//   if (!response.ok) return false;

//   const tokens = await response.json();

//   console.log({ tokens });
//   return res.json();
// }
