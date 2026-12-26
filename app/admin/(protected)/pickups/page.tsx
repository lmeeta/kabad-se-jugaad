import {
  type PickupRowItem,
  PickupsManagerClient,
  type StaffMemberOption,
} from "@/components/admin/PickupsManagerClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminPickupsPage() {
  await requireStaffRole(["team", "admin"]);
  const supabase = await createServerSupabaseClient();

  let pickups: PickupRowItem[] = [];
  let staffMembers: StaffMemberOption[] = [];

  if (supabase) {
    const [pickupRes, staffRes] = await Promise.all([
      supabase
        .from("pickup_requests")
        .select(
          "id, donor_name, phone, email, area, address, item_types, preferred_slot, notes, status, assigned_to, created_at",
        )
        .order("created_at", { ascending: false })
        .limit(100),
      supabase
        .from("profiles")
        .select("id, full_name, role")
        .in("role", ["team", "admin"])
        .eq("is_active", true),
    ]);

    pickups = (pickupRes.data ?? []).map((p) => ({
      id: p.id,
      donorName: p.donor_name,
      phone: p.phone,
      email: p.email,
      area: p.area,
      address: p.address,
      itemTypes: p.item_types,
      preferredSlot: p.preferred_slot,
      notes: p.notes,
      status: p.status,
      assignedTo: p.assigned_to,
      createdAt: p.created_at,
    }));

    staffMembers = (staffRes.data ?? []).map((m) => ({
      id: m.id,
      fullName: m.full_name,
      role: m.role,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Pickup Requests</h1>
        <p className="text-sm text-muted">
          Family contact details are private to active team and admin members.
        </p>
      </div>
      <PickupsManagerClient initialPickups={pickups} staffMembers={staffMembers} />
    </div>
  );
}
