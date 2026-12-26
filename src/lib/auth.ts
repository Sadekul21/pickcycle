import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";
import { isValidPhone } from "./validation";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db(process.env.DB_NAME);

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: "select_account",
    },
  },
  user: {
    additionalFields: {
      phone: { type: "string", required: false },
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
      },
      isActive: {
        type: "boolean",
        required: false,
        defaultValue: true,
        input: false,
      },
      mustChangePassword: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
    },
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await db
            .collection("user")
            .findOne({ _id: new ObjectId(session.userId) });

          if (user?.isActive === false) {
            throw new APIError("FORBIDDEN", {
              message: "This account has been deactivated.",
            });
          }
        },
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      const isSignUp = ctx.path === "/sign-up/email";
      const isUpdate = ctx.path === "/update-user";
      if (!isSignUp && !isUpdate) return;

      const { name, phone, image } = ctx.body;

      if ((isSignUp || name !== undefined) && !String(name ?? "").trim()) {
        throw new APIError("BAD_REQUEST", { message: "Full name is required." });
      }
      if ((isSignUp || phone !== undefined) && !isValidPhone(String(phone ?? ""))) {
        throw new APIError("BAD_REQUEST", {
          message: "Enter a valid phone number.",
        });
      }
      if (image && !String(image).startsWith("https://res.cloudinary.com/")) {
        throw new APIError("BAD_REQUEST", { message: "Upload a valid photo." });
      }
    }),
  },
  plugins: [
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => ({ email: user.email }),
      },
    }),
  ],
});
