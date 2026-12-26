import { auth } from "@/lib/auth";
import { getUser } from "@/lib/session";

const sendError = (message: string, status = 400) =>
  Response.json({ message }, { status });

export async function POST(request: Request) {
  const user = await getUser();
  if (!user?.mustChangePassword) {
    return sendError("You don’t have permission to do this.", 403);
  }

  const body = await request.json().catch(() => null);
  const newPassword = String(body?.password ?? "");
  if (newPassword.length < 8 || newPassword.length > 128) {
    return sendError("Use a password of 8 to 128 characters.");
  }

  const { internalAdapter, password } = await auth.$context;
  const accounts = await internalAdapter.findAccounts(user.id);
  const oldHash = accounts.find(
    (account) => account.providerId === "credential"
  )?.password;

  if (
    oldHash &&
    (await password.verify({ hash: oldHash, password: newPassword }))
  ) {
    return sendError("Choose a password that’s different from the temporary one.");
  }

  await internalAdapter.updatePassword(user.id, await password.hash(newPassword));
  await internalAdapter.updateUser(user.id, { mustChangePassword: false });

  return Response.json({ message: "Password saved" });
}
