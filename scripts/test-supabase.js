const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

// Load .env.local manually
const envPath = path.resolve(__dirname, "../.env.local");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const [key, ...vals] = trimmed.split("=");
      const val = vals.join("=").trim().replace(/^["']|["']$/g, "");
      process.env[key.trim()] = val;
    }
  });
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

console.log("--------------------------------------------------");
console.log("HAS Agung Sentosa - Supabase Connection Tester");
console.log("--------------------------------------------------");

if (!url || !key) {
  console.log("❌ URL atau API Key belum diisi di file .env.local");
  console.log("NEXT_PUBLIC_SUPABASE_URL:", url ? "OK" : "KOSONG");
  console.log("API KEY:", key ? "OK" : "KOSONG");
  process.exit(1);
}

console.log("Menghubungkan ke:", url);
const supabase = createClient(url, key);

async function runTest() {
  try {
    // 1. Test query practitioners
    const { data: practitioners, error: pError } = await supabase
      .from("practitioners")
      .select("id, full_name, category")
      .limit(5);

    if (pError) {
      console.error("❌ Gagal membaca tabel practitioners:", pError.message);
      console.log("\nTips: Pastikan migration (001_initial_schema.sql & seed.sql) sudah dijalankan di SQL Editor Supabase.");
      process.exit(1);
    }

    console.log("✅ Berhasil terhubung ke Supabase!");
    console.log(`✅ Data Tenaga Ahli (${practitioners.length} baris):`);
    practitioners.forEach((p) => {
      console.log(`   - [${p.category}] ${p.full_name}`);
    });

    // 2. Test branches
    const { data: branches } = await supabase.from("branches").select("name").limit(1);
    if (branches && branches.length > 0) {
      console.log(`✅ Cabang aktif: ${branches[0].name}`);
    }

    console.log("--------------------------------------------------");
    console.log("🎉 SEMUA PENGUJIAN DATABASE BERHASIL (SIAP DIGUNAKAN)!");
    console.log("--------------------------------------------------");
  } catch (err) {
    console.error("❌ Terjadi kesalahan koneksi:", err.message);
  }
}

runTest();
