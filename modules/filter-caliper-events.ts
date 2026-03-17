import { ZuploRequest, ZuploContext } from "@zuplo/runtime";

export default async function (
  request: ZuploRequest,
  context: ZuploContext
): Promise<ZuploRequest | Response> {
  let body: any;

  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ message: "JSON inválido" }),
      {
        status: 400,
        headers: {
          "content-type": "application/json"
        }
      }
    );
  }

  const valorFiltro = body?.data?.properties?.eventType;

  const permitidos = [
    "login",
    "course_access",
    "assignment_submission"
  ];

  if (!permitidos.includes(valorFiltro)) {
    return new Response(null, { status: 204 });
  }

  return request;
}
