import { auth } from "@/lib/auth";
import { getUser } from "@/lib/session";
import { isValidEmail, isValidPhone } from "@/lib/validation";

const sendError = (message: string, status = 400) =>
  Response.json({ message }, { status });

export async function POST(request: Request) {
  const admin = await getUser();
  if (admin?.role !== "admin") {
    return sendError("You don’t have permission to do this.", 403);
  }

  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim().toLowerCase();
  const phone = String(body?.phone ?? "").trim();
  const password = String(body?.password ?? "");

  if (!name) return sendError("Full name is required.");
  if (!isValidEmail(email)) return sendError("Enter a valid email address.");
  if (!isValidPhone(phone)) return sendError("Enter a valid phone number.");
  if (password.length < 8 || password.length > 128) {
    return sendError("Use a password of 8 to 128 characters.");
  }

  const { internalAdapter, password: passwordTools } = await auth.$context;

  if (await internalAdapter.findUserByEmail(email)) {
    return sendError("An account with this email already exists.", 409);
  }

  const operator = await internalAdapter.createUser(
    {
      name,
      email,
      phone,
      emailVerified: false,
      role: "operator",
      isActive: true,
      mustChangePassword: true,
    },
    { method: "admin" }
  );

  await internalAdapter.linkAccount({
    userId: operator.id,
    accountId: operator.id,
    providerId: "credential",
    password: await passwordTools.hash(password),
  });

  return Response.json({ id: operator.id }, { status: 201 });
}
