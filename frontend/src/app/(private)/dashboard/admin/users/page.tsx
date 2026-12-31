"use client";
import { useState } from "react";
import { date, Filter, Table } from "@/components/admin/ui";
import { api, ghost, useApi } from "@/lib/operator";

type User = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role?: string;
  district?: string;
  isVerified?: boolean;
  createdAt: string;
};

function List({ role }: { role: string }) {
  const { data, error, reload } = useApi<User[]>(
    `/api/v1/admin/users?role=${role}`,
  );
  const [failed, setFailed] = useState("");
  async function verify(u: User) {
    setFailed("");
    try {
      await api(`/api/v1/admin/users/${u._id}/verify`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVerified: !u.isVerified }),
      });
      reload();
    } catch (e) {
      setFailed((e as Error).message);
    }
  }
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <>
      {failed && <p className="mb-2 text-red-700">{failed}</p>}
      <Table
        head={[
          "Photo",
          "Name",
          "Email",
          "Role",
          "District",
          "Joined",
          "Verification",
        ]}
        rows={data.map((u) => ({
          id: u._id,
          cells: [
            u.image ? (
              <img
                key="i"
                src={u.image}
                alt=""
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              "—"
            ),
            u.name,
            u.email,
            u.role ?? "user",
            u.district ?? "—",
            date(u.createdAt),
            u.role === "operator" ? (
              <div key="v" className="flex items-center gap-2">
                <span>{u.isVerified ? "Verified" : "Pending"}</span>
                <button className={ghost} onClick={() => verify(u)}>
                  {u.isVerified ? "Unverify" : "Verify"}
                </button>
              </div>
            ) : (
              "—"
            ),
          ],
        }))}
      />
    </>
  );
}

export default function Users() {
  const [role, setRole] = useState("all");
  return (
    <>
      <h1 className="mb-4 font-display text-3xl">Manage users</h1>
      <Filter
        options={["all", "user", "operator", "admin"]}
        value={role}
        onChange={setRole}
      />
      <List key={role} role={role} />
    </>
  );
}
