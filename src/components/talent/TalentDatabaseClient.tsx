"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { useCity } from "@/context/CityContext";

export interface TalentCard {
  talentId: string;
  displayName: string;
  primaryCategory: string;
  categories: string[];
  city: string;
  state: string;
  verificationStatus: string;
  verificationLabel: string;
  availabilityStatus: string;
  experienceBand?: string | null;
  languages?: string[];
  updatedAt?: string | null;
}

export interface TalentFacets {
  total: number;
  verifiedTotal: number;
  states: Array<{ name: string; slug: string; count: number }>;
  cities: Array<{
    city: string;
    state: string;
    citySlug: string;
    stateSlug: string;
    count: number;
    indexable: boolean;
  }>;
  categories: Array<{ name: string; slug: string; count: number }>;
}

interface Props {
  initialState?: string;
  initialCity?: string;
  initialData?: {
    items: TalentCard[];
    total: number;
    verifiedCount: number;
    totalPages: number;
  };
  initialFacets?: TalentFacets;
}

function getBadgeClasses(status: string) {
  switch (status) {
    case "KYC_VERIFIED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "PAYROLL_ACTIVE":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "DOCS_SUBMITTED":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-slate-100 text-slate-600 border-slate-200";
  }
}

export default function TalentDatabaseClient({
  initialState = "all",
  initialCity = "all",
  initialData,
  initialFacets,
}: Props) {
  const router = useRouter();
  const { currentCity } = useCity();

  const [facets, setFacets] = useState<TalentFacets>(
    initialFacets || { total: 0, verifiedTotal: 0, states: [], cities: [], categories: [] }
  );
  const [items, setItems] = useState<TalentCard[]>(initialData?.items || []);
  const [total, setTotal] = useState(initialData?.total || 0);
  const [verifiedCount, setVerifiedCount] = useState(initialData?.verifiedCount || 0);
  const [totalPages, setTotalPages] = useState(initialData?.totalPages || 1);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState("");

  const [selectedState, setSelectedState] = useState(initialState);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [verificationFilter, setVerificationFilter] = useState("ALL");
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProfile, setModalProfile] = useState<TalentCard | null>(null);
  const [formState, setFormState] = useState({
    requesterName: "",
    requesterPhone: "",
    companyName: "",
    workersNeeded: "1",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    fetch(`${siteConfig.apiUrl}/api/talent/facets`)
      .then((r) => r.json())
      .then((json) => {
        if (json?.success && json.data) setFacets(json.data);
      })
      .catch(() => {});
  }, []);

  const fetchTalent = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const qs = new URLSearchParams();
      if (selectedState && selectedState !== "all") qs.set("state", selectedState);
      if (selectedCity && selectedCity !== "all") qs.set("city", selectedCity);
      if (selectedCategory && selectedCategory !== "all") qs.set("category", selectedCategory);
      if (verificationFilter !== "ALL") qs.set("verificationStatus", verificationFilter);
      if (activeSearch) qs.set("search", activeSearch);
      qs.set("page", String(page));
      qs.set("limit", "18");

      const resp = await fetch(`${siteConfig.apiUrl}/api/talent?${qs.toString()}`);
      const json = await resp.json();
      if (!resp.ok || !json?.success) {
        throw new Error(json?.message || "Unable to load talent directory.");
      }
      setItems(json.data.items || []);
      setTotal(json.data.total || 0);
      setVerifiedCount(json.data.verifiedCount || 0);
      setTotalPages(json.data.totalPages || 1);
    } catch (err: any) {
      setError(err?.message || "Could not load workforce profiles.");
    } finally {
      setLoading(false);
    }
  }, [selectedState, selectedCity, selectedCategory, verificationFilter, activeSearch, page]);

  useEffect(() => {
    fetchTalent();
  }, [fetchTalent]);

  const filteredCityOptions = useMemo(() => {
    if (!selectedState || selectedState === "all") return facets.cities || [];
    return (facets.cities || []).filter((c) => c.stateSlug === selectedState);
  }, [facets.cities, selectedState]);

  const handleStateChange = (nextState: string) => {
    setSelectedState(nextState);
    setSelectedCity("all");
    setPage(1);
    if (nextState === "all") router.push("/talent-database");
  };

  const handleCityChange = (nextCity: string) => {
    setSelectedCity(nextCity);
    setPage(1);
    if (nextCity !== "all" && selectedState !== "all") {
      router.push(`/talent-database/${selectedState}/${nextCity}`);
    } else if (nextCity !== "all") {
      const match = (facets.cities || []).find((c) => c.citySlug === nextCity);
      if (match) router.push(`/talent-database/${match.stateSlug}/${match.citySlug}`);
    }
  };

  const openCallbackModal = (profile: TalentCard | null = null) => {
    setModalProfile(profile);
    setIsModalOpen(true);
    setSubmitMessage("");
    setSubmitError("");
    setFormState({
      requesterName: "",
      requesterPhone: "",
      companyName: "",
      workersNeeded: "1",
      notes: "",
    });
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    setSubmitMessage("");
    try {
      const resp = await fetch(`${siteConfig.apiUrl}/api/talent/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          workersNeeded: Number(formState.workersNeeded) || 1,
          city: modalProfile?.city || (selectedCity !== "all" ? selectedCity : ""),
          state: modalProfile?.state || (selectedState !== "all" ? selectedState : ""),
          category:
            modalProfile?.primaryCategory ||
            (selectedCategory !== "all" ? selectedCategory : ""),
          talentId: modalProfile?.talentId,
        }),
      });
      const json = await resp.json();
      if (!resp.ok || !json?.success) {
        throw new Error(json?.message || "Failed to submit callback request.");
      }
      setSubmitMessage(
        json.data?.message || "Callback request received. Our operations desk will contact you shortly."
      );
    } catch (err: any) {
      setSubmitError(err?.message || "Could not submit request.");
    } finally {
      setSubmitting(false);
    }
  };

  const suggestedCityMatch =
    initialCity === "all" && currentCity?.slug
      ? (facets.cities || []).find((c) => c.citySlug === currentCity.slug)
      : undefined;

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Soft geo hint */}
      {suggestedCityMatch && (
        <div className="max-w-7xl mx-auto px-4 pt-5">
          <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span>
              Viewing national talent pool. Browsing from <strong>{suggestedCityMatch.city}</strong>?
            </span>
            <Link
              href={`/talent-database/${suggestedCityMatch.stateSlug}/${suggestedCityMatch.citySlug}`}
              className="font-bold text-sky-700 hover:underline"
            >
              View {suggestedCityMatch.count} profiles in {suggestedCityMatch.city} →
            </Link>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setActiveSearch(searchInput.trim());
              setPage(1);
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3"
          >
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search trade, city, or name..."
              className="lg:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <select
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              aria-label="Filter by state"
            >
              <option value="all">All States</option>
              {facets.states.map((st) => (
                <option key={st.slug} value={st.slug}>
                  {st.name} ({st.count})
                </option>
              ))}
            </select>
            <select
              value={selectedCity}
              onChange={(e) => handleCityChange(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              aria-label="Filter by city"
            >
              <option value="all">All Cities</option>
              {filteredCityOptions.map((c) => (
                <option key={`${c.stateSlug}-${c.citySlug}`} value={c.citySlug}>
                  {c.city} ({c.count})
                </option>
              ))}
            </select>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              {facets.categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name} ({cat.count})
                </option>
              ))}
            </select>
            <select
              value={verificationFilter}
              onChange={(e) => {
                setVerificationFilter(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              aria-label="Filter by verification status"
            >
              <option value="ALL">All Statuses</option>
              <option value="KYC_VERIFIED">KYC Verified</option>
              <option value="PAYROLL_ACTIVE">Verified & Active</option>
              <option value="DOCS_SUBMITTED">Docs Submitted</option>
              <option value="UNVERIFIED">Registered</option>
            </select>
          </form>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Showing <strong>{items.length}</strong> of <strong>{total}</strong> matching profiles ({verifiedCount} verified)
            </span>
            <button
              type="button"
              onClick={() => openCallbackModal(null)}
              className="bg-navy hover:bg-sky-700 text-white font-bold px-4 py-1.5 rounded-lg text-xs cursor-pointer"
            >
              Request Bulk Deployment Callback
            </button>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 h-44 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center text-red-700 text-sm">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <h2 className="text-lg font-bold text-slate-800">No profiles match these filters</h2>
            <p className="text-sm text-slate-500 mt-1">
              Submit a requirement and our operations team will deploy verified staff to your site.
            </p>
            <button
              type="button"
              onClick={() => openCallbackModal(null)}
              className="mt-4 bg-navy text-white font-bold px-5 py-2.5 rounded-xl text-sm cursor-pointer"
            >
              Request Sourcing Callback
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((person) => (
              <article
                key={person.talentId}
                className="bg-white rounded-2xl border border-slate-200 hover:border-sky-300 hover:shadow-md transition p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-navy">{person.displayName}</h2>
                      <p className="text-xs font-semibold text-sky-700 mt-0.5">
                        {person.primaryCategory}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${getBadgeClasses(
                        person.verificationStatus
                      )}`}
                    >
                      {person.verificationLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-3">
                    {person.city !== "Unspecified" ? person.city : "India"}
                    {person.state !== "Unspecified" ? `, ${person.state}` : ""}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(person.categories || []).slice(0, 3).map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">
                    {person.availabilityStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => openCallbackModal(person)}
                    className="px-3.5 py-1.5 rounded-lg bg-navy hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Request Callback
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            <span className="text-sm text-slate-600">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Indexable City Hubs */}
      {facets.cities.filter((c) => c.indexable).length > 0 && (
        <div className="max-w-7xl mx-auto px-4 mt-14">
          <h2 className="text-xl font-bold text-navy mb-4">Active City Talent Hubs</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {facets.cities
              .filter((c) => c.indexable)
              .slice(0, 20)
              .map((c) => (
                <Link
                  key={`${c.stateSlug}-${c.citySlug}`}
                  href={`/talent-database/${c.stateSlug}/${c.citySlug}`}
                  className="bg-white border border-slate-200 hover:border-sky-400 rounded-xl px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800"
                >
                  <span className="truncate">{c.city}</span>
                  <span className="text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full ml-2">
                    {c.count}
                  </span>
                </Link>
              ))}
          </div>
        </div>
      )}

      {/* Callback Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-xl leading-none cursor-pointer"
              aria-label="Close modal"
            >
              ×
            </button>
            <h3 className="text-lg font-bold text-navy">Request Hiring Callback</h3>
            <p className="text-xs text-slate-500 mt-1">
              {modalProfile
                ? `Inquiring about ${modalProfile.displayName} (${modalProfile.primaryCategory}, ${modalProfile.city}).`
                : "Share your workforce requirement and our team will connect you with verified candidates."}
            </p>
            {submitMessage ? (
              <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-800 text-sm">
                <strong>Request Received:</strong> {submitMessage}
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="mt-4 space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Your Name *"
                  value={formState.requesterName}
                  onChange={(e) => setFormState((s) => ({ ...s, requesterName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  type="tel"
                  placeholder="10-digit Mobile Number *"
                  value={formState.requesterPhone}
                  onChange={(e) => setFormState((s) => ({ ...s, requesterPhone: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  type="text"
                  placeholder="Company / Organization (optional)"
                  value={formState.companyName}
                  onChange={(e) => setFormState((s) => ({ ...s, companyName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  type="number"
                  min={1}
                  max={500}
                  placeholder="Workers Needed"
                  value={formState.workersNeeded}
                  onChange={(e) => setFormState((s) => ({ ...s, workersNeeded: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Deployment notes / shift requirement (optional)"
                  value={formState.notes}
                  onChange={(e) => setFormState((s) => ({ ...s, notes: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                {submitError && <p className="text-xs text-red-600">{submitError}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-navy hover:bg-sky-700 disabled:opacity-60 text-white font-bold py-2.5 rounded-xl text-sm cursor-pointer"
                >
                  {submitting ? "Submitting..." : "Submit Callback Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
