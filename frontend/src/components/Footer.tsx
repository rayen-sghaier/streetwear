import { BellRing, Instagram, Mail, MapPin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-5xl uppercase leading-none text-bone">
            DROPZONE
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-bone/62">
            Underground essentials for people who treat the sidewalk like a
            runway and the drop like a deadline.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-black uppercase text-acid">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-bone/70">
            <Link className="transition hover:text-bone" href="/shop">
              Shop Collection
            </Link>
            <Link className="transition hover:text-bone" href="/new-drops">
              New Drops
            </Link>
            <Link className="transition hover:text-bone" href="/admin/login">
              Admin Login
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-black uppercase text-ember">Contact</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-bone/70">
            <span className="inline-flex items-center gap-2">
              <Mail size={16} /> orders@dropzone.store
            </span>
            <span className="inline-flex items-center gap-2">
              <BellRing size={16} /> Phone order alerts
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} /> Worldwide street delivery
            </span>
            <span className="inline-flex items-center gap-2">
              <Instagram size={16} /> @dropzone.studio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
