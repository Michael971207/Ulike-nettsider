export function ContactForm() {
  return (
    <form className="card-soft grid gap-5 p-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium text-text">Full Name</label>
        <input className="w-full rounded-2xl border border-[#ecd8d2] bg-white px-4 py-3 outline-none transition focus:border-[#D97779]" placeholder="Your name" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-text">Phone / WhatsApp</label>
        <input className="w-full rounded-2xl border border-[#ecd8d2] bg-white px-4 py-3 outline-none transition focus:border-[#D97779]" placeholder="Your number" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-text">Email</label>
        <input type="email" className="w-full rounded-2xl border border-[#ecd8d2] bg-white px-4 py-3 outline-none transition focus:border-[#D97779]" placeholder="name@email.com" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-text">Treatment Interest</label>
        <select className="w-full rounded-2xl border border-[#ecd8d2] bg-white px-4 py-3 outline-none transition focus:border-[#D97779]">
          <option>Consultation</option>
          <option>Laser Hair Removal</option>
          <option>Facial Treatments</option>
          <option>Acne Solutions</option>
          <option>Skin Rejuvenation</option>
          <option>Product Recommendation</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-medium text-text">Message</label>
        <textarea rows={6} className="w-full rounded-[1.5rem] border border-[#ecd8d2] bg-white px-4 py-3 outline-none transition focus:border-[#D97779]" placeholder="Tell us a little about your skin goals, preferred time, or questions." />
      </div>
      <div className="md:col-span-2 flex flex-wrap items-center gap-3">
        <button type="submit" className="button-primary">Send Booking Request</button>
        <p className="text-sm leading-6 text-muted">We usually respond within one business day with the next available consultation options.</p>
      </div>
    </form>
  );
}
