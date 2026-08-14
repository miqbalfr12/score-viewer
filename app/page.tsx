import Link from "next/link";
import Image from "next/image";

const KUMPULAN_SHEET = {
 "dewasa-putra": {
  nama: "Dewasa Putra",
  id: "1Fatvwj9KKj9BlX5Lw1t1G9bhpk1HG1mDnhF99CnrzmM",
 },
 "dewasa-putri": {
  nama: "Dewasa Putri",
  id: "1FU9CLWQHDCPUFXTdwClLuKDzRt0SM2u2nGSbUG2lwjQ",
 },
 "u9-putra": {
  nama: "U9 Putra",
  id: "1sv0f6yybcLXff2VxtV4JgZuYwZeFDV7qt7SuMlY2eVM",
 },
 "u9-putri": {
  nama: "U9 Putri",
  id: "1P3mqZmqGMA_PgqSG71J7SmkPDwHDLrC9_J2razaVJ2w",
 },
 "u12-putra": {
  nama: "U12 Putra",
  id: "11d2zEdxN_R0kCKZiiurufeZg4jGj5DupHCTCmojlQOk",
 },
 "u12-putri": {
  nama: "U12 Putri",
  id: "1XsG5fL45uKCWhuvyqE7CRRSDHSVHvIv5lfEXnavch-A",
 },
 "u15-putra": {
  nama: "U15 Putra",
  id: "1yWy-vU-RQJ4N7HnWPuoFbgeOl3Djw7oEZCBhqYQrCmI",
 },
 "u15-putri": {
  nama: "U15 Putri",
  id: "1DWTtqksp2ApDuiX4AGiBtmmORGYNfJadOSp8X0ZcTyw",
 },
};

type Props = {
 searchParams: Promise<{[key: string]: string | string[] | undefined}>;
};
type KategoriKey = keyof typeof KUMPULAN_SHEET;

export default async function Home({searchParams}: Props) {
 const params = await searchParams;
 const kategoriAktif = (params.kategori as KategoriKey) || "u9-putri";
 const sheetPilihan = KUMPULAN_SHEET[kategoriAktif];

 if (!sheetPilihan) {
  return <div className="p-8 text-center">Kategori tidak ditemukan.</div>;
 }

 const SHEET_NAME = "Data Pendaftar!A:N";
 const API_KEY = process.env.GOOGLE_API_KEY;
 const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetPilihan.id}/values/${SHEET_NAME}?key=${API_KEY}`;

 let headers: string[] = [];
 let rowsData: any[][] = [];

 try {
  const res = await fetch(url, {cache: "no-store"});
  const data = await res.json();

  if (data.values && data.values.length > 0) {
   const rawData = data.values;
   const originalHeaders = rawData[0]; // Baris pertama (Header dari Excel)

   // --- BAGIAN FILTER KOLOM ---
   // Daftar kolom yang HANYA ingin ditampilkan (Pastikan ejaan mirip dengan di Excel)
   const kolomPilihan = [
    "No. Urut",
    "Name",
    "Asal Kontingen",
    "Gelombang",
    "No Bantalan",
    "Face Target",
   ];

   // 1. Cari tahu urutan index kolom tersebut di dalam Spreadsheet
   // (toLowerCase digunakan agar kebal terhadap huruf besar/kecil)
   const indexKolomDicari = kolomPilihan.map((namaKolom) => {
    return originalHeaders.findIndex(
     (headerExcel: any) =>
      headerExcel &&
      headerExcel.toString().trim().toLowerCase() === namaKolom.toLowerCase(),
    );
   });

   // 2. Buat header tabel hanya dari kolom yang berhasil ditemukan
   headers = kolomPilihan.filter((_, i) => indexKolomDicari[i] !== -1);

   // 3. Ambil baris data, lalu petakan (map) isinya agar hanya mengambil kolom yang dicari
   const validIndexes = indexKolomDicari.filter((idx) => idx !== -1);
   rowsData = rawData.slice(1).map((row: any[]) => {
    return validIndexes.map((idx) => row[idx] || "");
   });
   // ----------------------------
  }
 } catch (error) {
  console.error("Gagal mengambil data:", error);
 }

 return (
  <main className="font-sans min-h-screen bg-gray-100 pb-12">
   {/* 1. HEADER HITAM */}
   <header className="bg-black text-white px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6 border-b-4 border-red-600">
    <div className="flex-1 text-center md:text-left">
     <h1 className="text-2xl md:text-3xl font-bold mb-2">
      {sheetPilihan.nama} - Garut Horsebow Scoring
     </h1>
     <p className="text-sm md:text-base font-semibold">15 Agustus 2026</p>
     <p className="text-sm md:text-base">
      Lapangan Panahan Fespati Garut - SOR Raa Adiwijaya
     </p>
    </div>

    {/* LOGO-LOGO */}
    <div className="flex items-center gap-4">
     <img
      src="/kormi.png"
      alt="Logo KORMI"
      className="h-16 md:h-20 object-contain"
     />
     <img
      src="/fespatigarut.png"
      alt="Logo Fespati"
      className="h-16 md:h-20 object-contain"
     />
     <img
      src="/ghs.png"
      alt="Logo GHS"
      className="h-20 md:h-24 object-contain"
     />
    </div>
   </header>

   <div className="max-w-7xl mx-auto px-4 mt-6">
    {/* 2. TOMBOL KATEGORI */}
    <div className="flex flex-wrap gap-2 mb-6 justify-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
     {Object.entries(KUMPULAN_SHEET).map(([kunci, info]) => {
      const isActive = kategoriAktif === kunci;
      return (
       <Link
        key={kunci}
        href={`/?kategori=${kunci}`}
        className={`px-4 py-2 rounded-md font-semibold transition-colors text-sm ${
         isActive
          ? "bg-red-600 text-white shadow-md"
          : "bg-gray-100 text-gray-700 hover:bg-red-100 hover:text-red-700"
        }`}>
        {info.nama}
       </Link>
      );
     })}
    </div>

    {/* 3. TABEL DATA */}
    <div className="overflow-x-auto bg-white shadow-lg border border-gray-300">
     <table className="min-w-full border-collapse">
      <thead className="bg-red-600 text-white">
       {headers.length > 0 && (
        <tr>
         {headers.map((headerText: string, idx: number) => (
          <th
           key={idx}
           className="p-3 text-center border border-red-700 font-bold whitespace-nowrap">
           {headerText}
          </th>
         ))}
        </tr>
       )}
      </thead>

      <tbody className="text-gray-800 text-sm md:text-base">
       {rowsData.map((row: any[], rowIndex: number) => (
        <tr
         key={rowIndex}
         className={rowIndex % 2 === 0 ? "bg-white" : "bg-red-50"}>
         {headers.map((_, colIndex: number) => (
          <td
           key={colIndex}
           className="p-3 border border-gray-300 whitespace-nowrap text-center">
           {row[colIndex] || "-"}
          </td>
         ))}
        </tr>
       ))}
      </tbody>
     </table>

     {headers.length === 0 && (
      <div className="p-8 text-center text-gray-500 font-medium">
       Data tidak ditemukan. Pastikan nama header di Spreadsheet sesuai dengan
       kode.
      </div>
     )}
    </div>
   </div>
  </main>
 );
}
