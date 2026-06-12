const API_URL = import.meta.env.VITE_API_URL ?? "https://localhost:7000";

export type FraudReport = {
  id: number;
  impostorDetails: string;
  contactInfo: string;
  comments: string | null;
  createdAt: string;
};

export type CreateFraudPayload = {
  impostorDetails: string;
  contactInfo: string;
  comments?: string;
};

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = "No se pudo completar la solicitud.";

    try {
      const body = await response.json();
      message = body.message ?? message;
    } catch {
      message = response.statusText || message;
    }

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function createFraudReport(
  payload: CreateFraudPayload,
): Promise<FraudReport> {
  const response = await fetch(`${API_URL}/api/fraud`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleResponse<FraudReport>(response);
}

export async function getFraudReports(): Promise<FraudReport[]> {
  const response = await fetch(`${API_URL}/api/fraud`);

  return handleResponse<FraudReport[]>(response);
}
