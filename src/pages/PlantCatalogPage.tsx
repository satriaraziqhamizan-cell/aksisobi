import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, QrCode, Search } from 'lucide-react';
import { usePlantData } from '../context/PlantDataContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ResilientImage } from '../components/ResilientImage';
import { BackButton } from '../components/BackButton';
import type { PlantSpecies } from '../types/plantJourney';

type CatalogFilter = 'all' | 'konservasi' | 'buah' | 'peneduh-pangan';

function matchesCatalogFilter(plant: PlantSpecies, filter: CatalogFilter): boolean {
  if (filter === 'all') return true;
  const cat = plant.category.toLowerCase();
  if (filter === 'konservasi') {
    return cat.includes('langka') || cat.includes('konservasi') || cat.includes('kanopi');
  }
  if (filter === 'buah') {
    return cat.includes('buah') || cat.includes('agroforestri');
  }
  return cat.includes('peneduh') || cat.includes('pangan') || cat.includes('estetika');
}

function PlantCatalogCard({ plant }: { plant: PlantSpecies }) {
  const photos = useMemo(
    () => [plant.mainImage, ...(plant.galleryImages || [])].filter(Boolean),
    [plant.mainImage, plant.galleryImages]
  );
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const currentPhoto = photos[activePhotoIndex] || plant.mainImage;

  return (
    <article className="border border-zinc-200 bg-white rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 bg-[#F6F8F6] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200">
          <div className="min-h-[260px] lg:flex-1 flex items-center justify-center p-6 bg-[#F6F8F6]">
            <ResilientImage
              src={currentPhoto}
              alt={`${plant.plantName} (${plant.scientificName})`}
              fallbackTitle={plant.plantName}
              className="max-w-full max-h-[340px] w-auto h-auto object-contain rounded-lg"
            />
          </div>

          {(photos.length > 1 || plant.photoAttribution) && (
            <div className="p-4 sm:p-5 space-y-3 border-t border-zinc-200 bg-[#F6F8F6]">
              {photos.length > 1 && (
                <div className="flex items-center gap-2">
                  {photos.map((imgSrc, idx) => (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`Lihat foto ${idx + 1} ${plant.plantName}`}
                      className={`w-14 h-12 rounded-lg overflow-hidden border-2 bg-white flex items-center justify-center p-0.5 transition-colors ${
                        activePhotoIndex === idx
                          ? 'border-[#14532D]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={imgSrc}
                        alt={`${plant.plantName} galeri ${idx + 1}`}
                        fallbackTitle={plant.plantName}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              {plant.photoAttribution && (
                <p className="text-[11px] text-[#4E6156] leading-relaxed">
                  {plant.photoAttribution}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#166534]">
              <span className="font-mono font-semibold tabular-nums">
                {plant.plantCode}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#4E6156]">{plant.category}</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#0F1F17]">
                {plant.plantName}
              </h2>
              <p className="italic text-base text-[#4E6156] mt-1">
                {plant.scientificName}
              </p>
              {plant.localNames && (
                <p className="text-xs text-[#4E6156] mt-1">
                  Nama daerah / umum: {plant.localNames}
                </p>
              )}
            </div>

            {(plant.conservationStatus || plant.taxonomy) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#F6F8F6] border border-zinc-200/80 text-xs">
                {plant.conservationStatus && (
                  <div>
                    <p className="font-semibold text-[#166534]">
                      Status Konservasi (IUCN / CITES)
                    </p>
                    <p className="text-[#0F1F17] mt-0.5 leading-relaxed">
                      {plant.conservationStatus}
                    </p>
                  </div>
                )}
                {plant.taxonomy && (
                  <div>
                    <p className="font-semibold text-[#166534]">
                      Taksonomi Singkat
                    </p>
                    <p className="text-[#4E6156] mt-0.5 leading-relaxed">
                      {plant.taxonomy}
                    </p>
                  </div>
                )}
              </div>
            )}

            <p className="text-sm sm:text-base text-[#4E6156] leading-relaxed">
              {plant.overview}
            </p>

            {(plant.cultivationNote || plant.coordinatorNote) && (
              <p className="text-xs text-[#4E6156] border-l-2 border-[#166534] pl-3 leading-relaxed">
                {plant.cultivationNote || plant.coordinatorNote}
              </p>
            )}

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-200 text-sm">
              <div>
                <dt className="text-xs font-semibold text-[#4E6156]">
                  Bentuk Daun
                </dt>
                <dd className="text-[#0F1F17] mt-1">
                  {plant.characteristics.leafShape}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4E6156]">
                  Habitat &amp; Syarat Tumbuh
                </dt>
                <dd className="text-[#0F1F17] mt-1">
                  {plant.characteristics.habitat}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4E6156]">
                  Cahaya &amp; Air
                </dt>
                <dd className="text-[#0F1F17] mt-1">
                  {plant.careGuide.sunlight}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4E6156]">
                  Perawatan &amp; Pertumbuhan
                </dt>
                <dd className="text-[#0F1F17] mt-1">
                  {plant.careGuide.growthNotes}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              {plant.referenceUrls?.map((refLink) => (
                <a
                  key={refLink.url}
                  href={refLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#166534] hover:underline"
                >
                  {refLink.label}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
              {!plant.referenceUrls?.length && (
                <span className="text-[#4E6156]">
                  Punya bibit {plant.plantName}? Buka halaman Anda via QR Cocard.
                </span>
              )}
            </div>

            <Link
              to="/my-plant"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#14532D] text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
            >
              <QrCode className="w-4 h-4" />
              Pindai QR Pohonku
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function PlantCatalogPage() {
  const { plants } = usePlantData();
  const [filter, setFilter] = useState<CatalogFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return plants.filter((plant) => {
      if (!matchesCatalogFilter(plant, filter)) return false;
      if (!q) return true;
      return (
        plant.plantName.toLowerCase().includes(q) ||
        plant.scientificName.toLowerCase().includes(q) ||
        plant.plantCode.toLowerCase().includes(q) ||
        (plant.localNames || '').toLowerCase().includes(q) ||
        plant.category.toLowerCase().includes(q)
      );
    });
  }, [plants, filter, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1F17]">
      <Navbar variant="solid" />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#F6F8F6] border-b border-zinc-200 py-12 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-6 space-y-6">
            <div>
              <BackButton fallbackTo="/" label="Kembali ke Beranda" />
            </div>
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#166534]">
                Katalog Pohon Resmi ({plants.length} Jenis) · Aksi Tanam Sobat Bumi
              </p>
              <h1 className="text-4xl sm:text-5xl font-semibold leading-tight max-w-3xl text-[#0F1F17]">
                Katalog Jenis Pohon &amp; Panduan Botani
              </h1>
              <p className="text-base text-[#4E6156] max-w-2xl leading-relaxed">
                Database ilmiah {plants.length} jenis tanaman Aksi Tanam—mencakup
                taksonomi, status konservasi IUCN/CITES, syarat tumbuh, panduan
                perawatan lapangan, serta kredit foto Wikimedia Commons.
              </p>
            </div>

            {/* Filter & Search Bar */}
            <div className="pt-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter kategori tanaman"
                className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-zinc-200 rounded-lg w-fit"
              >
                {[
                  { id: 'all', label: `Semua (${plants.length})` },
                  { id: 'konservasi', label: 'Konservasi & Kanopi' },
                  { id: 'buah', label: 'Pohon Buah & Agroforestri' },
                  { id: 'peneduh-pangan', label: 'Peneduh & Pangan' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    onClick={() => setFilter(tab.id as CatalogFilter)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filter === tab.id
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#4E6156] hover:text-[#0F1F17]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-[#4E6156] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama pohon, latin, atau PL-..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-[#166534]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Plant Species Directory */}
        <section className="py-16 sm:py-24">
          <div className="max-w-[1200px] mx-auto px-6 space-y-10">
            {filteredPlants.length === 0 ? (
              <div className="border border-zinc-200 rounded-2xl p-10 text-center space-y-3 bg-[#F6F8F6]">
                <p className="text-lg font-semibold text-[#0F1F17]">
                  Tidak ada tanaman yang sesuai filter
                </p>
                <p className="text-sm text-[#4E6156]">
                  Ubah kata kunci pencarian atau pilih kategori &ldquo;Semua&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#14532D] text-white hover:bg-[#166534]"
                >
                  Tampilkan Semua Pohon
                </button>
              </div>
            ) : (
              filteredPlants.map((plant) => (
                <PlantCatalogCard key={plant.id} plant={plant} />
              ))
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
