import { useEffect, useState } from 'react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { MessageSquareHeart, ArrowRight } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { BRAND } from '../lib/constants';

export interface VerifiedReview {
  id: string;
  customerName: string;
  area: string;
  installationType: string;
  reviewText: string;
}

interface TestimonialsSectionProps {
  refreshTrigger: number;
  onContactClick: () => void;
}

export function TestimonialsSection({
  refreshTrigger,
  onContactClick,
}: TestimonialsSectionProps) {
  const [reviews, setReviews] = useState<VerifiedReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadReviews = async () => {
      try {
        const q = query(
          collection(db, 'reviews'),
          orderBy('createdAt', 'desc'),
          limit(6)
        );
        const snap = await getDocs(q);
        if (!active) return;
        const rows: VerifiedReview[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            customerName: String(data.customerName || ''),
            area: String(data.area || ''),
            installationType: String(data.installationType || ''),
            reviewText: String(data.reviewText || ''),
          };
        });
        setReviews(rows);
      } catch (error) {
        if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
          try {
            handleFirestoreError(error, OperationType.LIST, 'reviews');
          } catch {
            // Keep graceful empty state for public visitors
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadReviews();
    return () => {
      active = false;
    };
  }, [refreshTrigger]);

  return (
    <section className="bg-[#F0FDF4] py-20 lg:py-24 border-y border-emerald-950/5">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-wide text-[#14532D]">
            Customer Feedback
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#1F2937] [text-wrap:balance]">
            What Our Customers Say
          </h2>
        </div>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 rounded-2xl border border-emerald-950/10 bg-white/70 animate-pulse"
              />
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-white p-7"
              >
                <p className="text-[15px] leading-relaxed text-[#1F2937]">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
                <div className="mt-6 pt-4 border-t border-emerald-950/8">
                  <p className="font-display text-sm font-semibold text-[#14532D]">
                    {rev.customerName}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {rev.area} · {rev.installationType} Solar
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-emerald-950/10 bg-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#14532D] mb-4">
                <MessageSquareHeart className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1F2937]">
                We Publish Verified Customer Reviews Only
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
                To maintain complete transparency, {BRAND.name} does not display fabricated ratings
                or unverified testimonials. Planning a rooftop solar installation in Indore? Contact
                our team to discuss your requirements or share your feedback once your project is
                complete.
              </p>
            </div>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#14532D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
