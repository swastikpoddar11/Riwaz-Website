"use server";

import { revalidatePath } from "next/cache";
import { supabaseServer, supabasePublic } from "@/lib/supabase";
import { getCurrentUser } from "@/app/actions/authActions";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

interface BookingFormData {
  brandName: string;
  ownerName: string;
  phone: string;
  email: string;
}

interface DBBooking {
  id: string;
  stall_id: string;
  brand_name: string;
  owner_name: string;
  phone: string;
  email: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

const mapBooking = (b: DBBooking) => ({
  id: b.id,
  stallId: b.stall_id,
  brandName: b.brand_name,
  ownerName: b.owner_name,
  phone: b.phone,
  email: b.email,
  date: b.created_at,
  status: b.status,
});

// Fetch stalls (Public)
export async function getStalls() {
  const { data, error } = await supabasePublic.from("stalls").select("*").order("id");
  if (error) return { error: error.message };
  return { data };
}

// Fetch user bookings (Protected)
export async function getMyBookings() {
  const user = await getCurrentUser();
  if (!user) return { error: "Not logged in" };
  
  const { data, error } = await supabaseServer
    .from("bookings")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
    
  if (error) return { error: error.message };
  return { data: (data as DBBooking[]).map(mapBooking) };
}

// Fetch all bookings (Admin)
export async function getAllBookings() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return { error: "Unauthorized" };
  
  const { data, error } = await supabaseServer
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });
    
  if (error) return { error: error.message };
  return { data: (data as DBBooking[]).map(mapBooking) };
}

// Book a Stall (Protected)
export async function submitBooking(stallId: string, formData: BookingFormData) {
  const user = await getCurrentUser();
  if (!user) return { error: "Not logged in" };

  // 1. Mark stall as onHold
  const { error: stallErr } = await supabaseServer
    .from("stalls")
    .update({ status: "onHold" })
    .eq("id", stallId)
    .eq("status", "available");
    
  if (stallErr) return { error: "Stall might already be taken." };

  // 2. Create booking
  const { error: bookErr } = await supabaseServer
    .from("bookings")
    .insert([{
      user_id: user.id,
      stall_id: stallId,
      brand_name: formData.brandName,
      owner_name: formData.ownerName,
      phone: formData.phone,
      email: formData.email,
      status: "pending"
    }]);

  if (bookErr) {
    // Revert stall
    await supabaseServer.from("stalls").update({ status: "available" }).eq("id", stallId);
    return { error: bookErr.message };
  }

  // 3. Send WhatsApp Messages
  await sendWhatsAppMessage(
    user.phone, 
    `Thank you for booking Stall ${stallId} for ${formData.brandName}. Your request is pending admin approval.`
  );
  
  const adminPhone = process.env.ADMIN_WHATSAPP_NUMBER;
  if (adminPhone) {
    await sendWhatsAppMessage(
      adminPhone,
      `${formData.brandName} (${formData.ownerName}) is willing to book Stall ${stallId}. Please check the Admin Dashboard.`
    );
  }

  revalidatePath("/", "layout");
  return { success: true };
}

// Admin override stall status
export async function updateStallStatus(stallId: string, status: string) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return { error: "Unauthorized" };
  
  const { error } = await supabaseServer.from("stalls").update({ status }).eq("id", stallId);
  if (!error) revalidatePath("/", "layout");
  return error ? { error: error.message } : { success: true };
}

// Admin approve/reject booking
export async function updateBookingStatus(bookingId: string, newStallId: string, oldStallId: string, status: string, formData: BookingFormData) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return { error: "Unauthorized" };

  // Update booking
  const { error: bookErr } = await supabaseServer
    .from("bookings")
    .update({ 
      stall_id: newStallId, 
      status,
      brand_name: formData.brandName,
      owner_name: formData.ownerName,
      phone: formData.phone,
      email: formData.email
    })
    .eq("id", bookingId);

  if (bookErr) return { error: bookErr.message };

  // Free old stall if changed
  if (oldStallId !== newStallId) {
    await supabaseServer.from("stalls").update({ status: "available" }).eq("id", oldStallId);
  }

  // Set new stall status
  const stallStatus = status === "approved" ? "booked" : status === "pending" ? "onHold" : "available";
  const { error: stallErr } = await supabaseServer.from("stalls").update({ status: stallStatus }).eq("id", newStallId);
  if (stallErr) return { error: stallErr.message };

  revalidatePath("/", "layout");
  return { success: true };
}
