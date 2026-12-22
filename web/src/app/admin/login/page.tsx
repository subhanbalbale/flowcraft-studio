import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/adminSession";
import { login } from "../actions";

const ERR: Record<string, string> = {
  wrong: "That password is not right.",
  wait: "Too many tries. Wait 15 minutes.",
};

export default async function Login({ searchParams }: PageProps<"/admin/login">) {
  if (await isAdmin()) redirect("/admin");
  const { e } = await searchParams;
  return (
    <section className="admcard admlogin">
      <h1>Sign in</h1>
      {!adminConfigured() ? (
        <p className="admnote">Set ADMIN_SECRET (16 characters or more) on the server to turn the admin on.</p>
      ) : (
        <form action={login}>
          <label className="inp"><span>Password</span><input name="password" type="password" autoComplete="current-password" required autoFocus /></label>
          {typeof e === "string" && ERR[e] && <p className="ferr" role="alert">{ERR[e]}</p>}
          <button className="pill acc" type="submit">Sign in</button>
        </form>
      )}
    </section>
  );
}
