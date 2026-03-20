"use server";

import { supabaseServer } from "@/lib/supabase";
import { createSession, destroySession, getSession } from "@/lib/auth";
import bcrypt from "bcryptjs";

export async function signup(phone: string, passwordRaw: string) {
  try {
    const password_hash = await bcrypt.hash(passwordRaw, 10);
    
    const { data, error } = await supabaseServer
      .from("users")
      .insert([{ phone, password_hash, role: "user" }])
      .select("id, phone, role")
      .single();

    if (error) {
      if (error.code === "23505") return { error: "Phone number already registered." };
      return { error: error.message };
    }

    await createSession({ id: data.id, phone: data.phone, role: data.role });
    return { success: true };
  } catch (err) {
    return { error: (err as Error).message };
  }
}

export async function adminLogin(name: string, passwordRaw: string) {
  const adminNameEnv = process.env.ADMIN_USERNAME || "admin";
  const adminPassEnv = process.env.ADMIN_PASSWORD || "admin123";

  if (name === adminNameEnv && passwordRaw === adminPassEnv) {
    await createSession({ id: "admin-system", phone: "admin", role: "admin" });
    return { success: true };
  }

  // Optional: Check DB if you have multiple admins
  try {
    const { data: user, error } = await supabaseServer
      .from("users")
      .select("id, phone, password_hash, role")
      .eq("phone", name)
      .eq("role", "admin")
      .single();
      
    if (error || !user) return { error: "Invalid admin credentials." };
    
    const isValid = await bcrypt.compare(passwordRaw, user.password_hash);
    if (!isValid) return { error: "Invalid admin credentials." };
    
    await createSession({ id: user.id, phone: user.phone, role: user.role });
    return { success: true };
  } catch (err) {
    return { error: (err as Error).message };
  }
}

export async function login(phone: string, passwordRaw: string) {
  try {
    const { data: user, error } = await supabaseServer
      .from("users")
      .select("id, phone, password_hash, role")
      .eq("phone", phone)
      .single();
      
    if (error || !user) return { error: "Invalid phone number or password." };
    
    const isValid = await bcrypt.compare(passwordRaw, user.password_hash);
    if (!isValid) return { error: "Invalid phone number or password." };
    
    await createSession({ id: user.id, phone: user.phone, role: user.role });
    return { success: true };
  } catch (err) {
    return { error: (err as Error).message };
  }
}

export async function logout() {
  await destroySession();
  return { success: true };
}

export async function getCurrentUser() {
  return await getSession();
}
