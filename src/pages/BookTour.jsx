import BookingForm from "../components/BookingForm";

function BookTour() {
  return (
    <div className="bg-bg px-6 py-16 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-primary-pale text-primary font-bold text-xs uppercase tracking-wide px-3.5 py-1.5 rounded-full border-1.5 border-primary-light mb-3.5">
            Free Centre Visit
          </span>
          <h1 className="font-heading text-4xl font-black mb-3 text-text-dark">
            Book a Guided Tour
          </h1>
          <p className="text-text-mid text-base leading-7 max-w-md mx-auto">
            Come see our classrooms, meet our teachers, and get answers to all
            your questions. Tours are completely free and take about 45 minutes.
          </p>
        </div>

        <BookingForm />
      </div>
    </div>
  );
}

export default BookTour;
