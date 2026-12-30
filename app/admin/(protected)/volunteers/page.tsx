import {
  type VolunteerRowItem,
  VolunteersManagerClient,
} from "@/components/admin/VolunteersManagerClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminVolunteersPage() {
  const staff = await requireStaffRole(["team", "admin"]);
  const supabase = await createServerSupabaseClient();

  let volunteers: VolunteerRowItem[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("volunteers")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(150);

    volunteers = (data ?? []).map((row) => ({
      id: row.id,
      fullName: row.full_name,
      phone: row.phone,
      email: row.email,
      skills: row.skills,
      availability: row.availability,
      affiliation: row.affiliation,
      heardAbout: row.heard_about,
      notes: row.notes,
      status: row.status,
      createdAt: row.created_at,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Volunteers Directory</h1>
        <p className="text-sm text-muted">
          Review volunteer registrations, track outreach channels, and coordinate upcoming drives.
        </p>
      </div>

      <VolunteersManagerClient initialVolunteers={volunteers} role={staff.role} />
    </div>
  );
}
