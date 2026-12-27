# ♻️ PickCycle: Waste Collection & Recycling Platform

A waste collection and recycling platform built with Next.js App Router, TypeScript, Tailwind CSS, Better Auth, MongoDB, Stripe and a separate Express.js server.

Customers book a pickup for their plastic, paper, glass and organic waste. An operator collects it and weighs it, and the customer pays for the real weight, not the estimate. After sorting, they can see how much was actually recycled.

## 🌐 Live Demo

🔗 **Live Website:** https://pickcycle.vercel.app

🔗 **Client Repository:** https://github.com/Sadekul21/pickcycle

🔗 **Server Repository:** https://github.com/Sadekul21/pickcycle-server

## 📸 Project Preview

![PickCycle home page](./public/images/preview.png)

## 📖 About the Project

PickCycle has three kinds of users: customers who want their waste collected, operators who collect it, and an admin who keeps everything running. Each one has their own dashboard.

The frontend is a Next.js app and the backend is a separate Express.js REST API. Both use the same MongoDB database and are deployed on Vercel.

I built this project as part of my full-stack learning journey. The main focus was a workflow shared by three roles, where every step has to happen in the right order and the server decides who can do what.

## 🔄 How a Pickup Works

1. The customer chooses materials, estimates the weight and picks an area, date and time.
2. The admin approves the request and assigns an operator, or rejects it with a reason.
3. The operator confirms the time, collects the waste and records the real weight.
4. The final fee is worked out from that weight and the price saved when the request was made.
5. The customer pays by card through Stripe.
6. The operator records what was recycled and completes the request.

A request moves through these stages:

`Requested → Approved → Scheduled → Collected → Awaiting payment → Paid → Completed`

It can also be rejected by the admin, or cancelled before the waste is collected.

## ✨ Features

### Public

- 🏠 **Home page:** what we collect, how it works, sorting tips and waste facts.
- 🗂️ **Waste categories:** current prices, examples and a details page for each material.
- 🔐 **Authentication:** email and password, or Google sign in.

### Customer

- 📝 **Pickup requests:** choose one or more materials, add photos and see an estimated fee before sending.
- 📋 **My requests:** search, filter, follow each stage and cancel before collection.
- 💳 **Card payments:** pay the final fee with Stripe Checkout and see every payment later.
- ♻️ **Recycling results:** how much of each material was recycled and how much wasn't.
- 🤖 **Recycling assistant:** a Gemini chat that answers questions about sorting waste and using PickCycle.

### Operator

- 🚚 **Assigned requests:** only the requests given to that operator are visible.
- 📅 **Scheduling:** confirm or change the pickup time.
- ⚖️ **Collection record:** real weights, a photo and a note.
- 🏭 **Recycling record:** recycled and non-recycled weight, and the center each material went to.

### Admin

- 📊 **Overview:** totals, revenue, request stages and waste by category.
- 📈 **Reports:** filter by period, area and material.
- ✅ **Requests:** approve, reject, cancel, assign or change the operator.
- 🧩 **Categories, areas and recycling centers:** add, edit, turn on or off, and delete.
- 👷 **Operators:** create accounts, update details and deactivate them.
- 👥 **Customers:** view their details and request history.

### Across the Site

- 🔔 Notifications when a request moves to a new stage.
- ⏳ Loading skeletons, empty states and clear error messages.
- 🚫 Custom 401, 403, 404 and 500 pages.
- 📱 Responsive layout for mobile, tablet and desktop.

## 🛡️ Security

- **Roles are checked on the server.** The Express API verifies a short-lived JWT, then reads the user's role from the database on every protected route.
- **Nobody can sign up as an admin or operator.** Every new account is a customer. Operators are created by the admin.
- **Fees are never taken from the browser.** The server calculates them from the saved price and the recorded weight.
- **Payments are confirmed with Stripe.** Opening the success page doesn't mark anything as paid.
- **Keys stay out of the code.** They are kept in environment variables.

## 🗺️ Main Pages

| Route | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/about` | About us | Public |
| `/services` | Services | Public |
| `/waste-categories` | Waste categories | Public |
| `/waste-categories/[slug]` | Category details | Public |
| `/login` and `/register` | Login and registration | Public |
| `/dashboard` | Customer overview | Customer |
| `/dashboard/request-pickup` | New pickup request | Customer |
| `/dashboard/requests` | My requests | Customer |
| `/dashboard/payments` | Payments | Customer |
| `/operator/dashboard` | Operator overview | Operator |
| `/operator/requests` | Assigned requests | Operator |
| `/operator/recycling` | Recycling records | Operator |
| `/admin/dashboard` | Admin overview | Admin |
| `/admin/reports` | Reports | Admin |
| `/admin/requests` | Collection requests | Admin |
| `/admin/categories` | Waste categories | Admin |
| `/admin/areas` | Service areas | Admin |
| `/admin/operators` | Operators | Admin |
| `/admin/customers` | Customers | Admin |
| `/admin/recycling-centers` | Recycling centers | Admin |

Every role also has its own notifications and profile pages.

## 🛠️ Tech Stack

| Technology | Used for |
|---|---|
| Next.js 16 | App Router, layouts and server components |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 and daisyUI | Styling |
| Better Auth | Accounts, sessions, Google sign in and JWT |
| MongoDB | Database |
| Express.js | REST API, in a separate repository |
| Stripe | Card payments |
| Cloudinary | Image uploads |
| Google Gemini | Recycling assistant |
| Recharts | Charts |
| Lucide React | Icons |
| React Hot Toast | Toast messages |
| Vercel | Deployment |

## ⚙️ Installation

You need Node.js 20.9 or later, a MongoDB database, and the [PickCycle server](https://github.com/Sadekul21/pickcycle-server) running on port 5000.

### 1. Clone the repository

```bash
git clone https://github.com/Sadekul21/pickcycle.git
cd pickcycle
```

### 2. Install the packages

```bash
npm install
```

### 3. Add environment variables

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000

MONGODB_URI=
DB_NAME=pickcycle

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL of the Express server |
| `MONGODB_URI` | MongoDB connection string, same as the server |
| `DB_NAME` | Database name, same as the server |
| `BETTER_AUTH_SECRET` | Secret that protects login sessions |
| `BETTER_AUTH_URL` | URL of this app |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |

For Google sign in, add this redirect URI in Google Cloud Console:

```text
http://localhost:3000/api/auth/callback/google
```

### 4. Start the app

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

For a production build:

```bash
npm run build
npm start
```

Payments run in Stripe test mode. Use the card `4242 4242 4242 4242` with any future date and any CVC.

## 📚 What I Practiced

- Splitting a project into a Next.js client and an Express API
- Building one workflow that three different roles share
- Protecting pages and API routes by role
- Using Better Auth with MongoDB, Google sign in and JWT
- Taking card payments and checking them with Stripe webhooks
- Turning MongoDB data into charts and reports
- Uploading images to Cloudinary
- Giving an AI assistant live data and clear limits
- Handling loading, empty and error states
- Deploying a client and a server that depend on each other

## 👨‍💻 Author

**Md Sadekul Islam**
Computer Science Student | Full-Stack Web Developer

GitHub: https://github.com/Sadekul21

LinkedIn: https://www.linkedin.com/in/sadekulislamdev

⭐ If you like this project, feel free to look around the code and try the live site.
